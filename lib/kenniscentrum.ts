export type Categorie = 'Thuisbatterij' | 'Zonnepanelen' | 'Warmtepomp' | 'Laadpalen'

export interface KennisVideo {
  type: 'video'
  id: string
  title: string
  beschrijving: string
  // Replace these placeholder IDs with real YouTube video IDs
  youtubeId: string
  categorie: Categorie
  datum: string
}

export interface KennisArtikel {
  type: 'artikel'
  slug: string
  title: string
  intro: string
  content: string
  categorie: Categorie
  leestijd: string
  datum: string
  icon: string
  seoTitle: string
  seoDescription: string
}

export type KennisItem = KennisVideo | KennisArtikel

export const kennisItems: KennisItem[] = [
  // ── VIDEOS ──────────────────────────────────────────────────────────────────
  {
    type: 'video',
    id: 'video-thuisbatterij',
    title: 'Hoe werkt een Sigenergy thuisbatterij?',
    beschrijving:
      'Zaakvoerder Kobe Desmet legt uit hoe de Sigenergy thuisbatterij energie opslaat, hoe het EMS-systeem werkt en wanneer u het grootste financiële voordeel haalt.',
    youtubeId: '', // Vul hier het echte YouTube-video-ID in
    categorie: 'Thuisbatterij',
    datum: '10 mei 2026',
  },
  {
    type: 'video',
    id: 'video-zonnepanelen',
    title: 'Zonnepanelen plaatsen — wat moet u weten?',
    beschrijving:
      'Van dakanalyse tot ingebruikname: alles wat u moet weten voor u zonnepanelen laat installeren in Vlaanderen — inclusief oriëntatie, capaciteit en terugverdientijd.',
    youtubeId: 'RQYd7MkhkNI', // Vul hier het echte YouTube-video-ID in
    categorie: 'Zonnepanelen',
    datum: '2 april 2026',
  },
  {
    type: 'video',
    id: 'video-warmtepomp',
    title: 'Warmtepomp uitgelegd in 5 minuten',
    beschrijving:
      'Hoe werkt een lucht-water warmtepomp? Kobe Desmet legt het uit in gewone taal — inclusief COP, beschikbare subsidies en voor welke woningen een warmtepomp geschikt is.',
    youtubeId: '', // Vul hier het echte YouTube-video-ID in
    categorie: 'Warmtepomp',
    datum: '15 maart 2026',
  },

  // ── ARTIKELEN ───────────────────────────────────────────────────────────────
  {
    type: 'artikel',
    slug: 'thuisbatterij-kosten-2026',
    title: 'Hoeveel kost een thuisbatterij in 2026?',
    intro:
      'Een thuisbatterij is dé manier om uw zonne-energie maximaal te benutten en uw elektriciteitsfactuur drastisch te verlagen. Maar wat kost een Sigenergy thuisbatterij in 2026, en wanneer verdient u die investering terug?',
    categorie: 'Thuisbatterij',
    leestijd: '5 min lezen',
    datum: '5 juni 2026',
    icon: '🔋',
    seoTitle: 'Thuisbatterij kosten 2026 — prijs & ROI Sigenergy | SunSolutions',
    seoDescription:
      'Wat kost een thuisbatterij in 2026? Ontdek Sigenergy prijzen (5–20 kWh), terugverdientijd, ROI en premies. Compleet overzicht door SunSolutions, officieel Sigenergy Gold Installer.',
    content: `
<p>Een thuisbatterij is dé manier om uw zonne-energie maximaal te benutten en uw elektriciteitsfactuur gevoelig te verlagen. Steeds meer Vlamingen combineren zonnepanelen met een thuisbatterij om overdag opgewekte energie 's avonds en 's nachts te gebruiken. Maar wat kost zo'n Sigenergy-installatie precies in 2026, en wanneer verdient u die investering terug?</p>

<h2>Sigenergy thuisbatterij: prijsoverzicht 2026</h2>
<p>Als officieel Sigenergy Gold Installer biedt SunSolutions uitsluitend Sigenergy-systemen aan — behorende tot de meest geavanceerde thuisbatterijen op de Belgische markt. De totale installatieprijs hangt af van de gewenste opslagcapaciteit en uw specifieke thuissituatie.</p>

<h3>Kleine installaties (5–7 kWh)</h3>
<p>Ideaal voor alleenstaanden en koppels zonder elektrisch voertuig. Inclusief installatie en inbedrijfstelling: <strong>€ 5.000 – € 7.000</strong>. Met dit formaat benut u 70 à 80% van uw eigen opgewekte zonnestroom zelf, in plaats van die aan spotprijzen terug te leveren aan het net.</p>

<h3>Middelgrote installaties (10–15 kWh)</h3>
<p>De populairste keuze voor gezinnen van drie tot vier personen. Prijs inclusief installatie: <strong>€ 8.500 – € 11.500</strong>. Dit formaat is uitstekend combineerbaar met een laadpaal voor uw elektrische wagen, waardoor u ook uw auto oplaadt op 100% eigen groene stroom.</p>

<h3>Grote systemen (15–20+ kWh)</h3>
<p>Voor grotere gezinnen of woningen met zowel een warmtepomp als een elektrische wagen. Prijs inclusief installatie: <strong>€ 11.500 – € 15.000</strong>. Bij grotere systemen daalt de prijs per kWh fors, waardoor de investering per eenheid goedkoper wordt en de terugverdientijd verkort.</p>

<h2>Terugverdientijd en ROI</h2>
<p>De gemiddelde terugverdientijd van een Sigenergy thuisbatterij bedraagt in 2026 tussen <strong>6 en 9 jaar</strong> — afhankelijk van uw jaarverbruik, de grootte van uw zonnepaneleninstallatie en de evolutie van de energieprijzen. Bij een verwachte jaarlijkse energieprijsstijging van 5 tot 8% wordt de terugverdientijd elk jaar korter.</p>
<p>Concreet voorbeeld: een huishouden dat 10.000 kWh per jaar verbruikt en beschikt over een installatie van 4.000 Wp, kan met een 10 kWh batterij rekenen op een bijkomende besparing van <strong>€ 600 tot € 900 per jaar</strong> bovenop de bestaande opbrengst van de zonnepanelen alleen.</p>

<h2>Premies en fiscale voordelen in 2026</h2>
<p>Voor woningen ouder dan vijf jaar geldt in 2026 een <strong>btw-tarief van 6%</strong> op de installatie van een thuisbatterij gekoppeld aan zonnepanelen — tegenover 21% normaal. Op een investering van € 10.000 (exclusief btw) bespaart u zo € 1.500. Sommige intercommunales bieden bovendien aanvullende premies voor batterijopslag. SunSolutions overloopt bij elke offerte welke tegemoetkomingen op uw situatie van toepassing zijn.</p>

<h2>Waarom kiezen voor Sigenergy?</h2>
<p>Sigenergy staat bekend om zijn intelligent energiemanagementsysteem (EMS), een hoge roundtrip-efficiëntie van meer dan 95% en een stevige <strong>10 jaar productgarantie</strong>. Als officieel Gold Installer garandeert SunSolutions niet alleen een correcte installatie, maar ook volledige nazorg en technische ondersteuning. Bovendien is het systeem modulair opgebouwd: u kunt altijd extra capaciteit bijplaatsen wanneer uw verbruik groeit — dankzij de komst van een elektrische wagen of warmtepomp.</p>

<h2>Conclusie</h2>
<p>Een Sigenergy thuisbatterij is in 2026 een slimme en rendabele investering voor wie al zonnepanelen heeft of plant te installeren. Dalende batterijprijzen, stijgende energiekosten en beschikbare premies maken de business case alleen maar sterker. Vraag vandaag nog een vrijblijvende offerte aan — onze experts berekenen exact wat uw specifieke situatie oplevert.</p>
    `.trim(),
  },
  {
    type: 'artikel',
    slug: 'zonnepanelen-premies-vlaanderen-2026',
    title: 'Zonnepanelen premies Vlaanderen 2026 — volledig overzicht',
    intro:
      'Wie zonnepanelen laat installeren in Vlaanderen in 2026 kan rekenen op een reeks interessante financiële voordelen. Het premiestelsel is de afgelopen jaren veranderd, maar de tegemoetkomingen zijn nog steeds significant.',
    categorie: 'Zonnepanelen',
    leestijd: '6 min lezen',
    datum: '1 juni 2026',
    icon: '☀️',
    seoTitle: 'Zonnepanelen premies Vlaanderen 2026 — volledig overzicht | SunSolutions',
    seoDescription:
      'Welke premies zijn er voor zonnepanelen in Vlaanderen in 2026? BTW 6%, groenestroomcertificaten, Mijn VerbouwPremie, REGent-lening en meer. Actueel overzicht door SunSolutions.',
    content: `
<p>Wie zonnepanelen laat installeren in Vlaanderen in 2026, kan rekenen op een aantal interessante financiële voordelen. Het premiestelsel is de afgelopen jaren veranderd, maar er zijn nog steeds significante tegemoetkomingen beschikbaar. In dit artikel geeft SunSolutions een helder en actueel overzicht van alle mogelijkheden.</p>

<h2>Btw-verlaging: 6% in plaats van 21%</h2>
<p>De meest directe en zekere premie is de <strong>verlaagde btw van 6%</strong> op de installatie van zonnepanelen, op voorwaarde dat de woning ouder is dan vijf jaar. Op een installatie van € 10.000 exclusief btw bedraagt de besparing maar liefst <strong>€ 1.500</strong>. Deze maatregel is structureel van aard en geldt voor alle erkende installateurs zoals SunSolutions — geen aanvraag vereist.</p>

<h2>Groenestroomcertificaten (GSC)</h2>
<p>Wie zijn installatie tijdig aanvraagt, heeft recht op <strong>groenestroomcertificaten</strong> via de VREG. Per 1.000 kWh geproduceerde zonnestroom ontvangt u één certificaat, dat u verkoopt aan een energieleverancier tegen een minimumprijs van <strong>€ 90 per certificaat</strong>. Dit recht loopt 15 jaar na de ingebruikname van uw installatie. Voor een installatie van 6.000 Wp levert dit jaarlijks <strong>€ 400 tot € 600</strong> op, afhankelijk van uw productie en de actuele marktprijs.</p>

<h2>Mijn VerbouwPremie van de Vlaamse overheid</h2>
<p>De Mijn VerbouwPremie is een inkomensafhankelijke subsidie van de Vlaamse overheid voor energiebesparende renovaties. Zonnepanelen op zich worden niet rechtstreeks ondersteund, maar <strong>isolatie, warmtepompen en dakwerken</strong> die gelijktijdig worden uitgevoerd wél. Slim combineren loont: een geïntegreerd renovatieproject levert beduidend meer premies op dan losse ingrepen.</p>

<h2>Nettometering en capaciteitstarief: wat veranderde?</h2>
<p>De klassieke nettometing — waarbij u uw overproductie eenvoudig van de teller kon aftrekken — is in Vlaanderen afgeschaft voor nieuwe installaties. In de plaats came het <strong>capaciteitstarief</strong>: u betaalt een netvergoeding op basis van uw piekvermogen over de maand. Dit maakt een thuisbatterij extra interessant. Door uw eigen stroom 's avonds zelf te verbruiken, verlaagt u uw piek aanzienlijk en bespaart u op het capaciteitstarief.</p>

<h2>Energielening via REGent en andere lokale initiatieven</h2>
<p>Steden en gemeenten bieden via programma's zoals <strong>REGent</strong> (Gent), de provincie Oost-Vlaanderen en andere intercommunales renteloze of goedkope leningen voor energiezuinige investeringen, inclusief zonnepanelen. De voorwaarden en bedragen verschillen sterk per gemeente. SunSolutions helpt u graag om te bepalen welke leningen en subsidies in uw gemeente beschikbaar zijn en begeleidt u bij de administratie.</p>

<h2>Fluvius-aansluitingspremie en digitale meter</h2>
<p>Bij de installatie van zonnepanelen wordt automatisch een digitale meter geplaatst door Fluvius. In bepaalde regio's is hier een <strong>aansluitingspremie</strong> aan verbonden. De digitale meter registreert afname en injectie afzonderlijk, wat voor optimaal financieel beheer van uw zonne-installatie essentieel is.</p>

<h2>Conclusie</h2>
<p>Ondanks het verdwijnen van de klassieke nettometing blijven zonnepanelen in Vlaanderen in 2026 een uitstekende investering dankzij de btw-verlaging, groenestroomcertificaten en diverse subsidies. Gecombineerd met een thuisbatterij en slim energiebeheer maximaliseert u de return on investment. Vraag uw vrijblijvende offerte aan bij SunSolutions — inclusief een gepersonaliseerd premieoverzicht voor uw situatie en gemeente.</p>
    `.trim(),
  },
  {
    type: 'artikel',
    slug: 'warmtepomp-vs-gasketel-2026',
    title: 'Warmtepomp of gasketel — wat is slimmer in 2026?',
    intro:
      'De vraag "warmtepomp of gasketel?" is in 2026 actueler dan ooit. Energieprijzen fluctueren, de CO₂-heffing op aardgas stijgt en de Vlaamse subsidies voor warmtepompen zijn nooit zo aantrekkelijk geweest.',
    categorie: 'Warmtepomp',
    leestijd: '7 min lezen',
    datum: '20 mei 2026',
    icon: '♨️',
    seoTitle: 'Warmtepomp of gasketel 2026 — wat is de betere keuze? | SunSolutions',
    seoDescription:
      'Warmtepomp of gasketel installeren in 2026? Vergelijk aanschafkosten, werkingskosten, COP, subsidies en terugverdientijd in dit complete overzicht van SunSolutions.',
    content: `
<p>De vraag "warmtepomp of gasketel?" is in 2026 actueler dan ooit. Energieprijzen fluctueren, de CO₂-heffing op aardgas stijgt jaar na jaar en de Vlaamse subsidies voor warmtepompen zijn nooit eerder zo aantrekkelijk geweest. Maar is een warmtepomp altijd de juiste keuze? SunSolutions zet de feiten op een rij.</p>

<h2>Aanschafkosten vergeleken</h2>
<p>Een <strong>condensatieketel op aardgas</strong> kost inclusief installatie gemiddeld <strong>€ 2.500 tot € 4.500</strong> — een stuk minder dan een warmtepomp. Maar de werkingskosten liggen hoger: aardgas kost in 2026 gemiddeld € 0,10 tot € 0,13 per kWh, terwijl elektriciteit gecombineerd met zonnepanelen aanzienlijk goedkoper kan uitvallen.</p>
<p>Een <strong>lucht-water warmtepomp</strong> kost inclusief installatie <strong>€ 8.000 tot € 15.000</strong>, afhankelijk van het vermogen, het merk en de benodigde aanpassingen aan de bestaande installatie. De werkingskosten zijn echter 60 tot 70% lager dankzij een COP (coefficient of performance) van 3 tot 4 — wat betekent dat u voor elke kWh elektriciteit 3 tot 4 kWh warmte produceert.</p>

<h2>Terugverdientijd</h2>
<p>Bij de huidige energieprijzen en een gemiddeld gezinsverbruik voor verwarming van 15.000 kWh per jaar bedraagt de terugverdientijd van een warmtepomp <strong>8 tot 12 jaar</strong>. Gecombineerd met zonnepanelen en een thuisbatterij daalt dat naar <strong>6 tot 8 jaar</strong>, omdat u goedkope eigen zonnestroom gebruikt om uw woning te verwarmen — exact de aanpak die SunSolutions hanteert.</p>

<h2>Premies voor warmtepompen in 2026</h2>
<p>De Mijn VerbouwPremie van de Vlaamse overheid biedt in 2026 een tegemoetkoming van <strong>€ 3.000 tot € 5.000</strong> voor de installatie van een warmtepomp ter vervanging van een fossiele verwarmingsbron. Bovenop de verlaagde btw van 6% en mogelijke gemeentelijke premies kan de nettokost van een warmtepomp aanzienlijk dalen. SunSolutions begeleidt u door de volledige premieaanvraag.</p>

<h2>Wanneer is een warmtepomp geschikt voor uw woning?</h2>
<p>Een warmtepomp presteert het best in <strong>goed geïsoleerde woningen</strong> (EPC-label A, B of C). Voor slecht geïsoleerde woningen is de efficiëntie lager en is renovatie een logische eerste stap. Lage-temperatuurvloerverwarming of grote radiatoren zijn ideaal voor combinatie met een warmtepomp; bestaande radiatoren kunnen in veel gevallen worden behouden of worden vervangen door oversized exemplaren.</p>

<h2>Warmtepomp + zonnepanelen: de ideale combinatie</h2>
<p>Een warmtepomp en zonnepanelen vormen een <strong>ideale combinatie</strong>: beide systemen werken op elektriciteit. Met een Sigenergy thuisbatterij kunt u overdag opgewekte zonnestroom 's avonds en 's nachts gebruiken om uw woning te verwarmen of te koelen. Dit is precies het geïntegreerde energiesysteem dat SunSolutions voor ogen heeft: zonnepanelen, batterij én warmtepomp als één slim geheel dat uw volledige woning verduurzaamt.</p>

<h2>Conclusie</h2>
<p>Voor goed geïsoleerde woningen is een warmtepomp in 2026 duidelijk de slimmere keuze op lange termijn: lagere werkingskosten, hogere premies en een betere CO₂-voetafdruk. Voor slecht geïsoleerde woningen of bij een beperkt renovatiebudget kan een condensatieketel tijdelijk nog zinvol zijn. Bespreek uw specifieke situatie vrijblijvend met de experts van SunSolutions — wij adviseren eerlijk en op maat.</p>
    `.trim(),
  },
]

export const kennisArtikelen = kennisItems.filter(
  (item): item is KennisArtikel => item.type === 'artikel'
)

export const kennisVideos = kennisItems.filter(
  (item): item is KennisVideo => item.type === 'video'
)

export function getArtikelBySlug(slug: string): KennisArtikel | undefined {
  return kennisArtikelen.find((a) => a.slug === slug)
}

export function getRelatedItems(current: KennisArtikel, count = 3): KennisItem[] {
  const sameCategory = kennisItems.filter(
    (item) => item !== current && item.categorie === current.categorie
  )
  const others = kennisItems.filter(
    (item) => item !== current && item.categorie !== current.categorie
  )
  return [...sameCategory, ...others].slice(0, count)
}

export const categoryColors: Record<Categorie, { bg: string; from: string; to: string }> = {
  Thuisbatterij: { bg: 'rgba(45,212,191,0.08)', from: '#0d2b35', to: '#0a1f2e' },
  Zonnepanelen:  { bg: 'rgba(201,168,76,0.10)', from: '#2a1f00', to: '#1a1200' },
  Warmtepomp:    { bg: 'rgba(74,222,128,0.07)', from: '#0d2a1a', to: '#081a10' },
  Laadpalen:     { bg: 'rgba(99,102,241,0.10)', from: '#0d1230', to: '#080d20' },
}
