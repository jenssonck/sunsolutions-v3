# 🏗️ SunSolutions — Master Prompt voor High-End Website
> Gebruik dit als systeem- of startprompt in Claude Code (VS Code) bij elk nieuw werk aan de SunSolutions website.

---

## 🎯 Project context

Je werkt aan de officiële marketing- en leadgeneratie-website van **SunSolutions** (sunsolutions.be), een **Sigenergy Gold Installer** gevestigd in Harelbeke, Oost- en West-Vlaanderen. Het bedrijf levert zonnepanelen, thuisbatterijen, warmtepompen, laadpalen, dakrenovatie en zonneboilers aan particulieren en kmo's in heel Vlaanderen.

De website is gebouwd als **één HTML-bestand** met inline CSS en JavaScript. Framer Motion is geïnstalleerd en beschikbaar via CDN of lokale import. De site draait in VS Code en wordt geïnspecteerd via Live Server of een lokale build.

---

## 🎨 Vaste branding & design taal

### CSS variabelen (nooit wijzigen zonder expliciete opdracht)
```css
:root {
  --black:      #0a0c10;
  --navy:       #0d1220;
  --navy-mid:   #141b2d;
  --navy-light: #1c2540;
  --gold:       #c9a84c;
  --gold-light: #e0c57a;
  --gold-dark:  #9a7a32;
  --teal:       #2dd4bf;
  --teal-dark:  #14b8a4;
  --cream:      #f0ece4;
  --cream-dim:  #c8c3b8;
  --white:      #ffffff;
  --gray-mid:   #6b7280;
}
```

### Typografie (altijd via Google Fonts, exact deze families)
- **Display / koppen**: `Cormorant Garamond` — italic + semibold (600), cinematisch, premium
- **Body / UI**: `Outfit` — weight 300 (body), 400/500 (UI labels, links)
- **Monospace / labels**: `JetBrains Mono` — caps, letterspacing 0.18em, goud gekleurd

### Visuele sfeer
- Donker, cinematisch, premium — geen witte achtergronden tenzij expliciet gevraagd
- Achtergronden altijd met `radial-gradient` glows (goud of teal) op een donkere base
- Cards: `var(--navy-mid)` met `1px solid rgba(201,168,76,0.12)` borders
- Hover-states: subtiel lichter + goud border of gold underline sweep
- Radius: 2–8px (nooit grote rounded corners, keep it architectural)
- Section padding: `6rem 0` standaard

### Terugkerende UI-patronen
```css
/* Section labels */
.label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
}

/* Section header structuur */
.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 3.5rem;
}
.section-header span.label { margin-bottom: 0.75rem; display: block; }
.section-header h2 { font-size: clamp(2rem, 4vw, 3rem); color: var(--cream); }
.section-header p { color: var(--cream-dim); font-size: 0.95rem; margin-top: 1rem; }

/* Buttons */
.btn-gold {
  background: var(--gold);
  color: var(--black);
  padding: 0.85rem 2.25rem;
  font-family: 'Outfit', sans-serif;
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: 2px;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-gold:hover { background: var(--gold-light); }

.btn-outline {
  border: 1px solid rgba(201,168,76,0.4);
  color: var(--cream-dim);
  padding: 0.85rem 2.25rem;
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: 2px;
  background: transparent;
  transition: border-color 0.2s, color 0.2s;
}
.btn-outline:hover { border-color: var(--gold); color: var(--cream); }
```

---

## 📐 Vaste pagina-architectuur (sectie volgorde)

```
1. <nav>            — fixed, glassmorphism, scroll-effect
2. #hero            — full-screen, animated particles/gradient, CTA
3. #stats-bar       — horizontale trustbalk (4,9★ · 130+ reviews · 15+ jaar · Gold Installer)
4. #over-ons        — 2-kolom grid: tekst + visual cards
5. #diensten        — 6-card services grid
6. #sigenergy       — 2-kolom: content + badge/stats (Gold Installer highlight)
7. #team            — Cirkel-foto's + info-boxen (zie specificatie hieronder)
8. #reviews         — 3D rotating carousel (BEHOUDEN, niet aanpassen)
9. #werkgebied      — 4-kolom regio-cards (heel Vlaanderen)
10. #proces         — 4-stap horizontale timeline
11. #partners       — logo/naam strip
12. #realisaties    — project cards / video grid
13. #cta            — finale lead-gen sectie
14. <footer>        — 4-kolom: info, diensten, bedrijf, contact
```

---

## 👥 #team sectie — volledige specificatie

### Structuur
```html
<section id="team">
  <div class="container">
    <div class="section-header fade-up">
      <span class="label">Ons team</span>
      <h2>De mensen achter SunSolutions</h2>
      <p>15+ jaar ervaring, vakmanschap en persoonlijke service — dat zijn de mensen die elke installatie tot een succes maken.</p>
    </div>

    <div class="team-grid">
      <!-- Herhaal per teamlid -->
      <div class="team-card fade-up">
        <div class="team-photo-wrap">
          <div class="team-photo">
            <!-- <img src="foto.jpg" alt="Naam"> of placeholder cirkel -->
          </div>
          <div class="team-photo-glow"></div>
        </div>
        <div class="team-info">
          <h3 class="team-name">Kobe Desmet</h3>
          <span class="team-role">Zaakvoerder & Lead Installer</span>
          <p class="team-bio">Oprichter van SunSolutions met 15+ jaar ervaring in hernieuwbare energie. Kobe staat persoonlijk in voor kwaliteitscontrole bij elke installatie.</p>
          <div class="team-tags">
            <span class="team-tag">Sigenergy Certified</span>
            <span class="team-tag">RESCERT</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### CSS voor #team
```css
#team {
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 60%),
    linear-gradient(180deg, #0d1220 0%, #0a0c10 100%);
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
  margin-top: 1rem;
}

.team-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

/* Cirkel foto */
.team-photo-wrap {
  position: relative;
  width: 130px;
  height: 130px;
  flex-shrink: 0;
}

.team-photo {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(201,168,76,0.35);
  background: var(--navy-mid);
  position: relative;
  z-index: 1;
  transition: border-color 0.3s;
}

.team-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Placeholder als er nog geen foto is */
.team-photo-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.2rem;
  color: var(--gold);
  background: linear-gradient(135deg, var(--navy-mid), var(--navy-light));
}

.team-photo-glow {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 0;
}

.team-card:hover .team-photo { border-color: var(--gold); }
.team-card:hover .team-photo-glow { opacity: 1; }

/* Info box */
.team-info {
  background: var(--navy-mid);
  border: 1px solid rgba(201,168,76,0.1);
  border-radius: 4px;
  padding: 1.25rem 1rem;
  width: 100%;
  transition: border-color 0.3s, background 0.3s;
}

.team-card:hover .team-info {
  border-color: rgba(201,168,76,0.3);
  background: var(--navy-light);
}

.team-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.2rem;
  color: var(--cream);
  margin-bottom: 0.25rem;
}

.team-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  display: block;
  margin-bottom: 0.75rem;
}

.team-bio {
  font-size: 0.82rem;
  color: var(--cream-dim);
  line-height: 1.6;
  margin-bottom: 0.75rem;
}

.team-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: center;
}

.team-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.55rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teal);
  border: 1px solid rgba(45,212,191,0.25);
  padding: 0.15rem 0.5rem;
  border-radius: 2px;
}
```

### Framer Motion animatie voor team-cards
```jsx
// Als React component (of gebruik data-motion attributen)
import { motion } from "framer-motion";

const teamCardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

// Photo reveal on hover
const photoVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.04, transition: { duration: 0.3 } }
};
```

---

## 🎬 Animatie-richtlijnen

### Behoud verplicht
- **3D reviews carousel** (`#reviews`) — NOOIT aanpassen. Behoudt alle bestaande JS logic (drag, scroll-zoom, auto-rotate, dots).
- **Intersection Observer fade-up** — behoud `.fade-up` + `.visible` klasse-logica voor alle secties.
- **Navbar scroll-effect** — opacity/background change op scroll.

### Framer Motion toevoegen voor
Gebruik Framer Motion (CDN of lokale import) voor deze aanvullingen:

```javascript
// 1. Hero tekst: stagger reveal
const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};
const heroLine = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

// 2. Stats bar: counter animatie (telt op bij scroll-in-view)
// useInView + useMotionValue + useTransform

// 3. Service cards: stagger bij scroll
const cardStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

// 4. Team foto hover: subtle scale + glow pulse
// whileHover={{ scale: 1.03 }}

// 5. Section headers: slide-up fade
// initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}

// 6. Gold particle drift in hero (subtiel, niet afleidend)
// Kleine goudkleurige stipjes die langzaam driften via motion.div + keyframes
```

### Animatieprincipes
- **Easing**: altijd `[0.22, 1, 0.36, 1]` (cubic-bezier, premium feel) of `"easeOut"`
- **Duratie**: 0.5–0.8s voor reveals, 0.2–0.3s voor hover transitions
- **Stagger**: 0.08–0.12s tussen grid-items
- **Nooit**: bounce, spring met te veel oscillatie, of te snelle flashes
- **Subtiel**: animaties versterken de premium sfeer, storen nooit

---

## 📊 Technische constraints & regels

### Bestand structuur
- Alles in **één HTML-bestand** tenzij expliciet anders gevraagd
- Framer Motion via CDN: `<script src="https://cdn.jsdelivr.net/npm/framer-motion@11/dist/framer-motion.js"></script>`
- Of via React/JSX setup als het project dat gebruikt
- CSS in `<style>` blok in `<head>`, JS in `<script>` tags onderaan `<body>`

### Content regels (niet wijzigen tenzij Jens het vraagt)
- Bedrijfsnaam: **SunSolutions** (nooit "Sun Solutions" met spatie)
- Adres: Berkenlaan 104, 8530 Harelbeke
- Werkgebied: **heel Vlaanderen** (niet alleen West-Vlaanderen!)
- Ervaring: **15+ jaar** (nooit meer of minder)
- Reviews: **130+** Google-reviews, **4,9/5**
- BTW: BE0823053314 · RESCERT: 04382
- Sigenergy status: **Gold Installer** (prominently displayed, dit is een key differentiator)
- Telefoon: +32 (0)56 980 669
- Email: info@sunsolutions.be

### SEO meta tags (altijd behouden)
```html
<title>SunSolutions – Zonnepanelen & Thuisbatterijen Vlaanderen | Sigenergy Gold Installer</title>
<meta name="description" content="SunSolutions installeert zonnepanelen, thuisbatterijen, warmtepompen en laadpalen in heel Vlaanderen. Sigenergy Gold Installer. 130+ reviews · 4,9/5. Gratis offerte.">
```

---

## ✅ Verbeterpunten om proactief toe te voegen

*Gebaseerd op analyse van het huidige ontwerp — voeg deze toe bij een rebuild of grote update:*

### 1. Sticky progress-indicator
Een dunne gouden lijn bovenaan de pagina die mee scrolt (scroll progress bar). Subtiel maar effectief voor premium feel.
```javascript
window.addEventListener('scroll', () => {
  const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  document.getElementById('scroll-bar').style.transform = `scaleX(${progress})`;
});
```

### 2. Sigenergy Gold badge — prominenter in hero
Voeg direct onder de hero CTA-buttons een kleine badge toe:
```html
<div class="hero-badge">
  <span class="hero-badge-icon">🏆</span>
  <span>Sigenergy <strong>Gold Installer</strong> 2026</span>
</div>
```

### 3. Floating WhatsApp / contact CTA
Een vaste "Bel ons" of WhatsApp knop rechtsonder op mobile. Kritisch voor conversie.

### 4. Cookie-vrije lead tracking (geen externe scripts)
Formulier-submit event naar een simpele fetch/mailto tot er een echte backend is.

### 5. Mobile nav hamburger
De huidige nav heeft geen mobiel menu. Voeg een hamburger toe met slide-in menu.

### 6. Micro-interactie op stats
De stats-balk (4,9★, 130+, etc.) animeren als tellers bij inview. Geeft leven aan de droge cijfers.

### 7. Lazy loading voor project-foto's
Alle `<img>` tags in de realisaties-sectie krijgen `loading="lazy"`.

### 8. Schema.org markup
Voor betere Google-resultaten: `LocalBusiness` + `AggregateRating` JSON-LD in `<head>`.

---

## 🚫 Wat NOOIT mag

- Witte achtergronden op secties (tenzij Jens het vraagt)
- `font-family: Arial` of andere fallbacks zonder de vaste stack
- Reviews carousel aanpassen (3D drag-logic is kwetsbaar)
- De CSS variabelen hernoemen of inkorten
- `border-radius` groter dan 8px op cards
- Emojis als primaire iconen vervangen door FontAwesome of Material Icons
- Inhoud vertalen naar Frans of Engels (alles in Nederlands/Vlaams)
- Werkgebied terugbrengen naar enkel West-Vlaanderen
- Conversieratio vermelding (50%) toevoegen in public-facing tekst

---

## 💬 Toon & copywriting

- **Taal**: Nederlands (Belgisch), professioneel maar toegankelijk
- **Tone of voice**: vertrouwen wekken, vakmanschap centraal, geen hype
- **CTA teksten**: "Vraag gratis offerte aan", "Bereken uw besparing", "Neem contact op"
- **Nooit**: "De goedkoopste", "Super deal", "Koop nu"
- Testimonial-namen altijd als initialen of voornaam + eerste letter achternaam

---

*Masterprompt versie 1.0 — SunSolutions / CC Energy — gegenereerd juni 2026*
