"""
SunSolutions — crawler voor de bestaande live website
Bewaart: URL, statuscode, title, meta description (CSV)
         + leesbare tekst per pagina (docs/migratie/content/)
Limiet: 1 verzoek per seconde
"""

import csv
import os
import re
import time
import urllib.request
import urllib.parse
from html.parser import HTMLParser

START_URL   = "https://sunsolutions.be"
OUTPUT_CSV  = os.path.join(os.path.dirname(__file__), "oude-urls.csv")
CONTENT_DIR = os.path.join(os.path.dirname(__file__), "content")
DELAY       = 1.0  # seconden tussen verzoeken

os.makedirs(CONTENT_DIR, exist_ok=True)


# ── HTML-parser ──────────────────────────────────────────────────────────────

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title       = ""
        self.description = ""
        self.links       = []
        self.text_parts  = []
        self._in_title   = False
        self._skip       = False   # script / style blokken negeren

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self._in_title = True
        elif tag in ("script", "style", "noscript"):
            self._skip = True
        elif tag == "meta":
            name    = attrs.get("name", "").lower()
            prop    = attrs.get("property", "").lower()
            content = attrs.get("content", "")
            if name == "description" or prop == "og:description":
                if not self.description:
                    self.description = content.strip()
        elif tag == "a":
            href = attrs.get("href", "")
            if href:
                self.links.append(href)

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        elif tag in ("script", "style", "noscript"):
            self._skip = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        elif not self._skip:
            stripped = data.strip()
            if stripped:
                self.text_parts.append(stripped)

    def get_text(self):
        return "\n".join(self.text_parts)


# ── Hulpfuncties ─────────────────────────────────────────────────────────────

def normalize(url):
    """Verwijder fragment (#…) en trailing slash voor consistente vergelijking."""
    parsed = urllib.parse.urlparse(url)
    path   = parsed.path.rstrip("/") or "/"
    return urllib.parse.urlunparse((parsed.scheme, parsed.netloc, path, "", "", ""))

def is_internal(url, base_netloc):
    netloc = urllib.parse.urlparse(url).netloc
    return netloc == "" or netloc == base_netloc or netloc == "www." + base_netloc

def safe_filename(url):
    """Zet een URL om naar een veilige bestandsnaam."""
    path = urllib.parse.urlparse(url).path.strip("/") or "index"
    name = re.sub(r"[^a-zA-Z0-9_\-]", "_", path)
    return name[:120] + ".txt"

def fetch(url):
    """Haal een pagina op. Geeft (statuscode, html_tekst) terug."""
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "SunSolutions-MigratieBot/1.0 (inventarisatie)"}
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            charset = "utf-8"
            ct = resp.headers.get_content_charset()
            if ct:
                charset = ct
            return resp.status, resp.read().decode(charset, errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:
        print(f"  !! Fout bij {url}: {e}")
        return 0, ""


# ── Hoofd-crawler ─────────────────────────────────────────────────────────────

def crawl():
    base        = urllib.parse.urlparse(START_URL)
    base_netloc = base.netloc  # bijv. "sunsolutions.be"

    to_visit = [normalize(START_URL)]
    visited  = set()
    results  = []

    print(f"Start crawl van {START_URL}\n" + "-"*50)

    while to_visit:
        url = to_visit.pop(0)
        if url in visited:
            continue
        visited.add(url)

        print(f"  [{len(visited):>3}] {url}", end=" ... ", flush=True)
        time.sleep(DELAY)

        status, html = fetch(url)
        print(status)

        if not html:
            results.append({"url": url, "status": status, "title": "", "meta_description": ""})
            continue

        parser = PageParser()
        try:
            parser.feed(html)
        except Exception:
            pass

        title       = parser.title.strip()
        description = parser.description
        text        = parser.get_text()

        results.append({
            "url":              url,
            "status":           status,
            "title":            title,
            "meta_description": description,
        })

        # Sla tekst op als apart bestand
        filename = safe_filename(url)
        filepath = os.path.join(CONTENT_DIR, filename)
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(f"URL: {url}\n")
            f.write(f"Status: {status}\n")
            f.write(f"Titel: {title}\n")
            f.write(f"Description: {description}\n")
            f.write("\n" + "-"*60 + "\n\n")
            f.write(text)

        # Voeg nieuwe interne links toe aan de wachtrij
        for raw_link in parser.links:
            absolute = urllib.parse.urljoin(url, raw_link)
            absolute = normalize(absolute)
            parsed   = urllib.parse.urlparse(absolute)

            # Sla over: geen http(s), geen interne link, al bezocht, bestanden
            if parsed.scheme not in ("http", "https"):
                continue
            if not is_internal(absolute, base_netloc):
                continue
            if absolute in visited or absolute in to_visit:
                continue
            # Sla mediabestanden over
            ext = os.path.splitext(parsed.path)[1].lower()
            if ext in (".pdf", ".jpg", ".jpeg", ".png", ".webp", ".gif",
                       ".svg", ".mp4", ".zip", ".xml"):
                continue
            to_visit.append(absolute)

    return results


# ── CSV wegschrijven ──────────────────────────────────────────────────────────

def write_csv(results):
    with open(OUTPUT_CSV, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=["url", "status", "title", "meta_description"])
        writer.writeheader()
        writer.writerows(results)
    print(f"\nCSV opgeslagen: {OUTPUT_CSV}")


# ── Start ─────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    results = crawl()
    write_csv(results)

    ok   = [r for r in results if r["status"] == 200]
    err  = [r for r in results if r["status"] not in (200, 0)]
    fail = [r for r in results if r["status"] == 0]

    print("\n" + "="*50)
    print(f"Totaal gevonden pagina's : {len(results)}")
    print(f"  OK  (200)              : {len(ok)}")
    print(f"  Fout (4xx/5xx)         : {len(err)}")
    print(f"  Onbereikbaar           : {len(fail)}")
    print(f"Tekst-bestanden in       : {CONTENT_DIR}")
    print("="*50)
