# SunSolutions — Officiële Branding Guide
> Versie 1.0 — Juni 2026 | Gebaseerd op sunsolutions-v3.vercel.app

---

## 1. BEDRIJFSIDENTITEIT

### Naam & Tagline
- **Officiële naam**: SunSolutions *(altijd als één woord, hoofdletter S en H)*
- **Nooit**: Sun Solutions *(met spatie)*, sunsolutions, SUNSOLUTIONS
- **Tagline**: Sigenergy Gold Installer
- **Subtitel**: Smart Energy

### Bedrijfsgegevens
| Gegeven | Waarde |
|--------|--------|
| Adres | Berkenlaan 104, 8530 Harelbeke |
| Telefoon | +32 (0)56 980 669 |
| E-mail | info@sunsolutions.be |
| Website | sunsolutions.be |
| BTW | BE0823053314 |
| RESCERT | 04382 |
| Werkgebied | Heel Vlaanderen |
| Ervaring | 15+ jaar |
| Reviews | 130+ · 4,9/5 Google |
| Partnerstatus | Sigenergy Gold Installer |

---

## 2. KLEURENPALET

### Primaire kleuren

| Naam | HEX | RGB | Gebruik |
|------|-----|-----|---------|
| **Black** | `#0a0c10` | 10, 12, 16 | Diepste achtergrond, hero overlay |
| **Navy** | `#0d1220` | 13, 18, 32 | Sectie-achtergronden |
| **Navy Mid** | `#141b2d` | 20, 27, 45 | Cards, containers |
| **Navy Light** | `#1c2540` | 28, 37, 64 | Hover states, elevated cards |
| **Gold** | `#c9a84c` | 201, 168, 76 | Primaire accent, CTA's, highlights |
| **Gold Light** | `#e0c57a` | 224, 197, 122 | Hover gold, subtiele accenten |
| **Gold Dark** | `#9a7a32` | 154, 122, 50 | Diepte, schaduw op gold elementen |

### Secundaire kleuren

| Naam | HEX | RGB | Gebruik |
|------|-----|-----|---------|
| **Teal** | `#2dd4bf` | 45, 212, 191 | Certificaat-tags, technische labels |
| **Teal Dark** | `#14b8a4` | 20, 184, 164 | Hover teal |
| **Cream** | `#f0ece4` | 240, 236, 228 | Primaire tekstkleur op donker |
| **Cream Dim** | `#c8c3b8` | 200, 195, 184 | Secundaire tekst, beschrijvingen |
| **Gray Mid** | `#6b7280` | 107, 114, 128 | Subtiele labels, meta-informatie |
| **White** | `#ffffff` | 255, 255, 255 | Enkel voor specifieke contrasten |

### Kleurgebruik regels
- **Nooit** witte of lichte achtergronden op secties
- **Altijd** donkere basis met gouden accenten
- **Goud** is het enige primaire accentkleur — geen rood, blauw of groen als primary
- **Teal** enkel voor certificaten, tags en technische badges
- Gradient overlays op foto's: `rgba(10,12,16,0.75)` tot `rgba(10,12,16,0.92)`

### Achtergrond gradients (sectie-specifiek)
```css
/* Standaard sectie */
background: linear-gradient(180deg, #0d1220 0%, #0a0c10 100%);

/* Met gouden glow (hero, CTA) */
background:
  radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%),
  linear-gradient(180deg, #0d1220 0%, #0a0c10 100%);

/* Afwisselende sectie */
background: linear-gradient(180deg, #0a0c10 0%, #0d1220 100%);
```

---

## 3. TYPOGRAFIE

### Lettertype Stack

| Familie | Gewichten | Gebruik | Google Fonts |
|---------|-----------|---------|-------------|
| **Cormorant Garamond** | 400 italic, 600 semibold | Titels, display, hero tekst | ✅ |
| **Outfit** | 300 light, 400 regular, 500 medium | Body tekst, UI, navigatie | ✅ |
| **JetBrains Mono** | 400 regular | Labels, badges, technische tags | ✅ |

### Typografische schaal

| Element | Familie | Gewicht | Grootte | Andere properties |
|---------|---------|---------|---------|-------------------|
| Hero H1 | Cormorant Garamond | 600 | clamp(3rem, 6vw, 5rem) | italic, line-height 1.1 |
| Sectie H2 | Cormorant Garamond | 600 | clamp(2rem, 4vw, 3rem) | — |
| Card H3 | Cormorant Garamond | 600 | 1.2–1.4rem | — |
| Body tekst | Outfit | 300 | 0.95rem | line-height 1.7 |
| UI labels | Outfit | 500 | 0.82rem | letter-spacing 0.06em |
| Section labels | JetBrains Mono | 400 | 0.7rem | uppercase, letter-spacing 0.18em, kleur: gold |
| Badges/tags | JetBrains Mono | 400 | 0.55–0.6rem | uppercase, letter-spacing 0.1–0.14em |
| Navigatie | Outfit | 400 | 0.85rem | letter-spacing 0.02em |

### Typografie regels
- Section labels altijd in **JetBrains Mono**, goud, uppercase, brede letterspatiëring
- Grote titels altijd in **Cormorant Garamond** — nooit Outfit voor H1/H2
- Body tekst en UI altijd in **Outfit**
- **Nooit** Arial, Helvetica of andere fallbacks als primair lettertype
- Gouden italic tekst in hero: `font-style: italic; color: var(--gold)`

---

## 4. COMPONENTEN & UI PATRONEN

### Knoppen

**Primaire knop (Gold)**
```
Achtergrond: #c9a84c
Tekstkleur: #0a0c10 (zwart)
Padding: 0.85rem 2.25rem
Font: Outfit 500
Grootte: 0.82rem
Letter-spacing: 0.06em
Tekst: UPPERCASE
Border-radius: 2px
Hover: achtergrond #e0c57a
```

**Secundaire knop (Outline)**
```
Achtergrond: transparant
Border: 1px solid rgba(201,168,76,0.4)
Tekstkleur: #c8c3b8
Padding: 0.85rem 2.25rem
Hover: border #c9a84c, tekst #f0ece4
```

### Cards
```
Achtergrond: #141b2d
Border: 1px solid rgba(201,168,76,0.12)
Border-radius: 4–8px
Hover border: rgba(201,168,76,0.3)
Hover achtergrond: #1c2540
Transition: 0.3s ease
```

### Section Labels (boven elke sectietitel)
```
Font: JetBrains Mono
Grootte: 0.7rem
Kleur: #c9a84c (gold)
Uppercase + letter-spacing: 0.18em
Optioneel: horizontale lijn ervoor (—)
```

### Tags & Badges
```
Certificaat-tags (teal):
  Border: 1px solid rgba(45,212,191,0.25)
  Tekstkleur: #2dd4bf
  
Categorie-tags (gold):
  Border: 1px solid rgba(201,168,76,0.25)
  Tekstkleur: #c9a84c

Padding: 0.15rem 0.5rem
Border-radius: 2px
Font: JetBrains Mono, 0.55rem, uppercase
```

### Navigatie
```
Achtergrond (scroll): rgba(13,18,32,0.95) + backdrop-blur: 20px
Achtergrond (top): transparant
Logo: Cormorant Garamond bold + "Sigenergy Gold Installer" subtitel in gold
Links: Outfit 400, 0.85rem
CTA knop: Gold primaire knop
Dropdown: navy-mid achtergrond, gold hover
```

### Team cirkels
```
Diameter: 130px
Border: 2px solid rgba(201,168,76,0.35)
Hover border: #c9a84c
Achtergrond placeholder: gradient navy-mid → navy-light
Initialen: Cormorant Garamond, 2.2rem, gold
Glow bij hover: radial-gradient gold, opacity 0–1
```

---

## 5. ANIMATIES & BEWEGING

### Easing curves
```
Premium reveal: cubic-bezier(0.22, 1, 0.36, 1)
Standaard: easeOut
Hover transitions: 0.2–0.3s
Scroll reveals: 0.5–0.8s
Stagger tussen items: 0.08–0.12s
```

### Vaste animatiepatronen
- **Fade-up reveal**: `opacity 0→1, y 40→0` bij scroll-in-view
- **Stagger grid**: items verschijnen met 0.08–0.12s vertraging per item
- **Hero tekst**: stagger per regel, 0.12s interval
- **Stats tellers**: optellen van 0 naar eindwaarde bij inview
- **Foto hover**: scale 1→1.03, glow opacity 0→1
- **Card hover**: border lichter, achtergrond lichter, subtiele lift

### Animatieregels
- **Nooit** bounce of overdreven spring animaties
- **Nooit** animaties die langer duren dan 1 seconde
- Animaties versterken de premium sfeer — ze vallen nooit op
- Alle animaties via **Framer Motion** (niet CSS keyframes voor complexe beweging)

---

## 6. FOTOGRAFIE & BEELDEN

### Stijlrichtlijnen
- Voorkeur voor **eigen projectfoto's** boven stockfoto's
- Sfeer: professioneel, cinematisch, vakmanschap centraal
- Belichting: voorkeur voor gouden uurtje, bewolkt of dageraad
- Geen overdreven felgekleurde of gefilterde foto's
- Zwarte Sigenergy panelen fotografisch prominent

### Overlay behandeling op foto's
- Altijd donkere gradient overlay voor tekstleesbaarheid
- Hero: `linear-gradient(rgba(10,12,16,0.6), rgba(10,12,16,0.9))`
- Cards: `linear-gradient(transparent 40%, rgba(10,12,16,0.9) 100%)`

### Bestandsstructuur
```
public/
├── images/
│   ├── team/         — teamfoto's (vierkant, min. 400×400px)
│   └── logo.png      — officieel logo
├── projecten/        — realisatiefoto's (liggend, min. 800×600px)
└── logos/            — partner logos (Sigenergy, RESCERT)
```

---

## 7. TONE OF VOICE & COPYWRITING

### Karakter
- **Vertrouwen**: vakmanschap en eerlijkheid centraal
- **Persoonlijk**: geen callcenters, rechtstreeks contact
- **Professioneel**: technische expertise zonder jargon
- **Vlaams**: toegankelijk, nuchter, geen hype

### Taalregels
- Altijd **Nederlands (Belgisch)** — nooit Frans of Engels in publieke teksten
- Aanspreken als **"u"** (formeel) — nooit "jij" of "je"
- **Nooit**: "de goedkoopste", "super deal", "koop nu", "beperkte tijd"
- **Wel**: "vakmanschap", "op maat", "persoonlijk begeleid", "zonder verborgen kosten"

### Vaste CTA-teksten
- Primair: "Vraag gratis offerte aan"
- Secundair: "Bereken uw besparing"
- Tertair: "Neem contact op" / "Maak een afspraak"
- Urgentie: "Binnen 48u reactie"

### Cijfers altijd vermelden
- 130+ reviews · 4,9/5 Google
- 15+ jaar ervaring
- Sigenergy Gold Installer
- RESCERT 04382

---

## 8. DIGITALE TOEPASSINGEN

### Website
- Framework: Next.js 16 + Tailwind CSS + Framer Motion
- Live: sunsolutions-v3.vercel.app
- Toekomstig domein: sunsolutions.be

### Social Media richtlijnen
- **Achtergrond**: altijd donker (#0d1220 of #0a0c10)
- **Accent**: goud (#c9a84c)
- **Lettertype voor graphics**: Cormorant Garamond (titels) + Outfit (tekst)
- **Nooit**: witte achtergrond met gekleurde tekst
- Projectfoto's altijd met subtiele gouden overlay of badge

### E-mailhandtekening structuur
```
[Naam]
[Functie] — SunSolutions
Sigenergy Gold Installer

📞 +32 (0)56 980 669
✉️ info@sunsolutions.be
🌍 sunsolutions.be
📍 Berkenlaan 104, 8530 Harelbeke
```

---

## 9. WAT NOOIT MAG

### Visueel
- ❌ Witte of lichte sectie-achtergronden
- ❌ Groene accenten als primaire kleur (dit is de concurrent)
- ❌ Border-radius groter dan 8px op cards
- ❌ Stockfoto's van generieke zonnepanelen als hoofdvisuaal
- ❌ Drukke of overdreven animaties

### Tekst & Communicatie
- ❌ "Sun Solutions" met spatie
- ❌ Werkgebied beperken tot West-Vlaanderen
- ❌ Ervaring anders dan "15+ jaar" vermelden
- ❌ Frans- of Engelstalige publieke content
- ❌ Prijsbeloften of garanties die niet nagekomen kunnen worden

### Technisch
- ❌ Arial of andere system fonts als primair lettertype
- ❌ Reviews carousel aanpassen (3D drag-logica is kwetsbaar)
- ❌ CSS variabelen hernoemen

---

## 10. SIGENERGY GOLD INSTALLER STATUS

Dit is de **belangrijkste differentiator** van SunSolutions. Altijd prominent vermelden.

### Vermelding richtlijnen
- In navbar: "Sigenergy Gold Installer" als subtitel onder logo
- In hero: badge met 🏆 icoon
- In Over Ons sectie: eigen dedicated kaart
- In footer: "Sigenergy Gold" badge
- In e-mailhandtekening: altijd vermelden

### Wat het betekent (voor communicatie)
- Niet te koop — verdiend door bewezen kwaliteit
- Exclusieve garantievoorwaarden voor klanten
- Prioritaire technische support van Sigenergy
- Toegang tot volledige productlijn inclusief nieuwste generatie

---

*SunSolutions Branding Guide v1.0 — CC Energy / SunSolutions — Juni 2026*
*Voor vragen: info@sunsolutions.be*

---

## 11. ICONEN — Lucide React bibliotheek

Alle emoji iconen worden vervangen door **Lucide React** outline iconen. Stijlregel: `strokeWidth={1.5}`, nooit filled.

| Icoon component | Gebruik | Kleur |
|----------------|---------|-------|
| `<Sun />` | Zonnepanelen | Gold |
| `<BatteryCharging />` | Thuisbatterij | Gold |
| `<Thermometer />` | Warmtepomp | Gold |
| `<Zap />` | Laadpalen | Gold |
| `<Home />` | Dakrenovatie | Gold |
| `<Droplets />` | Zonneboiler | Gold |
| `<Award />` | Gold Installer badge | Gold |
| `<ShieldCheck />` | RESCERT certificaat | Teal |
| `<MapPin />` | Locatie / adres | Cream |
| `<Phone />` | Telefoon | Cream |
| `<Mail />` | E-mail | Cream |
| `<Globe />` | Werkgebied | Cream |
| `<Handshake />` | Kennismaking (proces stap 1) | Gold |
| `<ClipboardList />` | Offerte (proces stap 2) | Gold |
| `<Wrench />` | Installatie (proces stap 3) | Gold |
| `<CheckCircle />` | Oplevering (proces stap 4) | Teal |
| `<MessageSquare />` | Reviews / testimonials | Cream |

### Icoon grootte richtlijnen
- **UI iconen** (inline, buttons, nav): 16–20px
- **Sectie-iconen** (diensten, proces): 28–32px
- **Hero badges**: 20–24px
- Altijd `strokeWidth={1.5}` — dunner = meer premium

---

## 12. VISUELE VOORBEELDEN PER COMPONENT

### Sectie header opmaak
```
[MONO LABEL IN GOUD]          ← JetBrains Mono, 0.7rem, uppercase, #c9a84c
Grote Titel in Cormorant      ← Cormorant Garamond 600, cremekleurig
  met italic gouden woord     ← italic gedeelte in #c9a84c
Beschrijvende subtekst        ← Outfit 300, #c8c3b8, max-width 640px
```

### Card opmaak
```
┌─────────────────────────────────┐  ← border rgba(201,168,76,0.12)
│ [ICOON IN GOUD]                 │  ← Lucide, 28px, #c9a84c
│                                 │
│ CATEGORIE LABEL                 │  ← JetBrains Mono, 0.6rem, gold
│ Titel in Cormorant Garamond     │  ← 1.2rem, #f0ece4
│                                 │
│ Beschrijvende tekst in Outfit   │  ← 0.82rem, #c8c3b8
│ licht (300) met ruime          │
│ regelafstand (1.6)             │
│                                 │
│ [TEAL TAG]  [GOLD TAG]         │  ← JetBrains Mono badges
└─────────────────────────────────┘  ← bg #141b2d
```

### Team lid opmaak
```
      ╭─────╮
      │ KD  │   ← Cirkel 130px, border rgba(201,168,76,0.35)
      │     │   ← Initialen Cormorant Garamond, #c9a84c
      ╰─────╯
┌─────────────────────────────────┐
│ Naam in Cormorant Garamond      │  ← 1.2rem, #f0ece4
│ ROL IN MONO                     │  ← JetBrains Mono, 0.6rem, gold
│                                 │
│ Bio tekst in Outfit light       │  ← 0.82rem, #c8c3b8
│                                 │
│ [TEAL BADGE]  [TEAL BADGE]     │
└─────────────────────────────────┘  ← bg #141b2d, border gold
```

---

*SunSolutions Branding Guide v1.1 — CC Energy / SunSolutions — Juni 2026*
*Voor vragen: info@sunsolutions.be*
