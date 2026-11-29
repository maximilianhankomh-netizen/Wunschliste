// =====================================================================
//  MEINE WUNSCHLISTE
//  In dieser Datei stehen alle Inhalte der Seite.
//
//  Am einfachsten bearbeitest du sie über die Admin-Seite (admin.html).
//  Von Hand geht es aber auch:
//    - Texte stehen zwischen "geraden Anführungszeichen".
//    - Nach jedem Eintrag steht ein Komma.
//    - Zeigt die Seite danach eine Fehlermeldung, fehlt meistens ein Komma
//      oder ein Anführungszeichen in der zuletzt geänderten Zeile.
//
//  Felder eines Wunsches:
//    id            Kurzname für Direktlinks (…/#kopfhoerer). Nicht ändern, sonst
//                  funktionieren bereits verschickte Direktlinks nicht mehr.
//    titel         Name des Wunsches (Pflicht)
//    beschreibung  Kurz: was genau und warum
//    kategorie     z. B. "Technik", "Bücher", "Kleidung", "Erlebnisse"
//    prioritaet    1 = Herzenswunsch, 2 = würde mich freuen, 3 = Kleinigkeit
//    preis         Ungefährer Preis in Euro, nur die Zahl (z. B. 24.99)
//    anzahl        Wie oft du dir das wünschst (z. B. 4). Fehlt es, gilt 1.
//    details       Zusatzinfos wie Größe, Farbe, Modell, ISBN …
//    bild          Pfad zu einem Bild, z. B. "bilder/jacke.jpg"
//    links         Ein oder mehrere Links zu Shops: { "name": …, "url": … }
//    hinweis       Persönliche Notiz, erscheint in Handschrift
//    erfuellt      true = schon geschenkt bekommen
// =====================================================================

window.WUNSCHLISTE = {
  "einstellungen": {
    "titel": "Sarahs Wunschliste",
    "einleitung": "Schön, dass du vorbeischaust! Hier steht alles, worüber ich mich gerade freuen würde. Die Preise sind ungefähre Richtwerte. Wenn du unsicher bist, frag mich einfach.",
    "amazonWunschliste": "https://www.amazon.de/hz/wishlist/ls/1MOHA13C56Y7B?ref_=wl_share",
    "groessen": {},
    "fusszeile": "",
    "name": "Sarah",
    "farbe": "rosa",
  },
  "wuensche": [
    {
      "id": "gutschein-sephora",
      "titel": "Gutschein Sephora",
      "prioritaet": 1,
      "bild": "https://www.sephora.de/on/demandware.static/-/Library-Sites-SephoraV2/default/dwc72fa4f1/LP/2026-gift-card/egift-cardD.png",
      "links": [
        {
          "name": "Sephora.de",
          "url": "https://www.sephora.de/carte-cadeau_DE.html?co=egiftcard",
        },
      ],
    },
    {
      "id": "ninety-9-gutschein",
      "titel": "Ninety-9 Gutschein",
      "prioritaet": 1,
      "bild": "https://ninety-9.de/cdn/shop/files/Gift_Card_2026.png?v=1776343144&width=1800",
      "links": [
        {
          "name": "Ninety-9.de",
          "url": "https://ninety-9.de/de/products/ninety-9-gift-cards",
        },
      ],
    },
    {
      "id": "bettwaesche-2",
      "titel": "Bettwäsche",
      "beschreibung": "B 240 x L 220 cm\n\nB 40 x L 80 cm",
      "prioritaet": 1,
      "preis": 90,
      "bild": "https://cdn.shopify.com/s/files/1/0613/3107/9307/files/DEQ22WES66362-188959_af3dc3d194fd90eb4e8457ee8504d769_mod_21.jpg?v=1759226125&width=660&height=880&crop=center",
      "links": [
        {
          "name": "Westwing.de",
          "url": "https://www.westwing.de/baumwollsatin-bettdeckenbezug-comfort-in-braun-148344.html?simple=DEQ22WES66362-188959",
        },
      ],
    },
    {
      "id": "bettwaesche",
      "titel": "Bettwäsche",
      "beschreibung": "B 240 x L 220 cm\n\nB 40 x L 80 cm",
      "prioritaet": 1,
      "preis": 82.68,
      "bild": "https://cdn.shopify.com/s/files/1/0613/3107/9307/files/DEQ22WES42299-182205_48d9065470dc3518485c17d63af62b39_dtl_3.jpg?v=1773318930&width=2000&height=2667&crop=center",
      "links": [
        {
          "name": "Westwing.de",
          "url": "https://www.westwing.de/flanell-bettdeckenbezug-biba-aus-baumwolle-in-taupe-143946.html?simple=DEQ22WES42299-182205",
        },
      ],
    },
    {
      "id": "house-of-pilates-gutschein",
      "titel": "House of Pilates Gutschein",
      "beschreibung": "für Discovery Paket \nWert: 69€",
      "prioritaet": 1,
      "preis": 69,
      "bild": "https://houseofpilatesdresden.de/assets/studio-gruppe-sidebend-400-DurDAkZK.webp",
      "links": [
        {
          "name": "Houseofpilatesdresden.de",
          "url": "https://houseofpilatesdresden.de/gutscheine",
        },
      ],
    },
    {
      "id": "seidenkissenbezug",
      "titel": "Seidenkissenbezug",
      "beschreibung": "Größe: König\nFarbe: Ivory",
      "prioritaet": 1,
      "preis": 36.76,
      "bild": "https://www.mykitsch.eu/cdn/shop/files/4772-Sleep-satin-king-pillowcase-ivory-Hero-1280x1280px.jpg?v=1776466536&width=900",
      "links": [
        {
          "name": "Mykitsch.eu",
          "url": "https://www.mykitsch.eu/de/products/king-pillowcase-ivory",
        },
      ],
    },
    {
      "id": "wimpernzange",
      "titel": "Wimpernzange",
      "beschreibung": "pro curl Wimpernzange tweezerman",
      "prioritaet": 1,
      "preis": 26,
      "bild": "https://media.sephora.eu/content/dam/gdam/europe/digital/massivpimupload/T/TWEEZERMAN/265461/91533-media_swatch.jpg",
      "links": [
        {
          "name": "Sephora.de",
          "url": "https://www.sephora.de/p/wimpernzange-pro-master---rosegold-265461.html",
        },
      ],
    },
    {
      "id": "ghd-chronos-curve-grand-tong-lockenstab-in-grand-pink",
      "titel": "ghd chronos curve grand tong Lockenstab in Grand Pink",
      "prioritaet": 1,
      "preis": 211.65,
      "bild": "https://www.hagel-shop.de/cdn/shop/files/12143506_2_swatch.jpg?v=1787837392&width=1946",
      "links": [
        {
          "name": "Hagel",
          "url": "https://www.hagel-shop.de/products/ghd-chronos-curve-grand-tong-lockenstab-in-grand-pink",
        },
      ],
      "hinweis": "für Rabattcode bei Max melden, wird bedeutend günstiger",
    },
    {
      "id": "klassische-leopardenmuster-personalisierte-leder-alle-neue-kindle-huelle",
      "titel": "Klassische Leopardenmuster Personalisierte Leder Alle neue Kindle Hülle",
      "prioritaet": 1,
      "preis": 35.62,
      "details": {
        "Kindle-Modell": "KPW6 - (SA568B)",
        "Design": "Entwurf 2",
        "Personalisierung": "Sarah",
      },
      "bild": "https://i.etsystatic.com/64881891/r/il/63a83e/8077494208/il_794xN.8077494208_bud2.jpg",
      "links": [
        {
          "name": "Etsy",
          "url": "https://www.etsy.com/de/listing/4513564965/klassische-leopardenmuster?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=leopard+kindle+case&ref=sr_gallery-1-2&pro=1&content_source=484d3e52-b444-4bb8-bfb9-2a44c9194c60%253ALTc00f8bfe012daecf2504378e7138af73dfe0fa06&organic_search_click=1&logging_key=484d3e52-b444-4bb8-bfb9-2a44c9194c60%3ALTc00f8bfe012daecf2504378e7138af73dfe0fa06&variation0=6671327324&variation1=6668687077",
        },
      ],
    },
  ],
};
