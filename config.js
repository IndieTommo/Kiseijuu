const CONFIG = {

  // SEO
  metaTitle: "Dein Produkt Erfahrungen - ehrlicher Überblick",
  metaDescription: "Hier steht eine kurze Beschreibung deiner Seite. Ersetze diesen Text durch eine passende Zusammenfassung zu deinem Produkt.",
  metaKeyword: "Dein Produkt Erfahrungen",
  canonical: "https://deine-domain.de/dein-produkt/",
  ogImage: "https://deine-domain.de/dein-produkt/img/og.jpg",

  // Branding
  siteName: "Dein Magazinname",
  logo: "📋",

  // Article Header
  articleLabel: "Erfahrungsbericht",
  heroHeadline: "Ich habe Dein Produkt getestet - hier ist mein ehrlicher Eindruck",
  heroSubline: "Hier steht ein kurzer Einstieg, der erklärt, worum es auf dieser Seite geht und warum das Produkt interessant sein könnte.",
  authorName: "Dein Name",
  authorDate: "Monat Jahr",

  // Hook
  hookText: `
    <p>Hier steht der Einstieg zu deinem Produkt. Beschreibe kurz die Situation, das Problem oder den Wunsch deiner Zielgruppe.</p>
    <p><strong>Dieser Abschnitt sollte direkt neugierig machen.</strong> Ersetze ihn durch einen natürlichen, glaubwürdigen Einstieg.</p>
  `,

  // Story Sections
  storySections: [
    {
      headline: "Was ist Dein Produkt?",
      showH2: true,
      text: `
        <p>Hier erklärst du in einfachen Worten, was dein Produkt ist und welchen Nutzen es haben soll.</p>
        <p>Beschreibe nicht nur Funktionen, sondern auch, warum diese für die Zielgruppe relevant sind.</p>
      `
    },
    {
      headline: "Mein erster Eindruck",
      showH2: true,
      text: `
        <p>Hier steht ein persönlicher Erfahrungsabschnitt. Beschreibe, was dir zuerst aufgefallen ist und wie der Einstieg mit dem Produkt war.</p>
        <p>Nutze konkrete Beobachtungen, damit der Text glaubwürdig und nicht wie eine klassische Werbeseite wirkt.</p>
      `
    },
    {
      headline: "Was mir besonders aufgefallen ist",
      showH2: true,
      text: `
        <p>Hier kannst du die wichtigsten Vorteile, Besonderheiten oder Unterschiede zu ähnlichen Angeboten beschreiben.</p>
        <p>Bleibe konkret und vermeide übertriebene Versprechen. Der Text soll wie ein seriöser Erfahrungsbericht wirken.</p>
      `
    },
    {
      headline: "Mein Fazit",
      showH2: true,
      text: `
        <p>Hier steht deine abschließende Einschätzung. Für wen eignet sich das Produkt, für wen eher nicht?</p>
        <p><strong>Schließe mit einer klaren, persönlichen Empfehlung ab.</strong> Ersetze diesen Platzhalter durch dein echtes Fazit.</p>
      `
    }
  ],

  // Product Box
  product: {
    name: "Dein Produktname",
    benefits: [
      "Hier steht Vorteil 1 deines Produkts",
      "Hier steht Vorteil 2 deines Produkts",
      "Hier steht Vorteil 3 deines Produkts",
      "Hier steht ein Trust- oder Garantiehinweis"
    ],
    rating: "4.8",
    ratingCount: "1.247"
  },

  // Trust Badges
  trustBadges: [
    { icon: "✓", label: "Geprüfter Anbieter" },
    { icon: "↩", label: "Garantie verfügbar" },
    { icon: "🔒", label: "Sichere Zahlung" }
  ],

  // CTA
  ctaUrl: "https://www.digistore24.com/redir/DEINLINK/",
  cloakPath: "./go.html",
  ctaText: "Jetzt mehr erfahren →",
  ctaTextShort: "Mehr erfahren →",
  ctaSubtext: "Offizieller Anbieter · Sichere Zahlung · Weitere Informationen auf der Produktseite",
  ctaUrgency: "Aktuell ist ein besonderes Angebot verfügbar",

  // Testimonials
  reviews: [
    {
      name: "Kunde A.",
      location: "Ort",
      stars: 5,
      text: "Hier steht eine kurze Beispielbewertung. Ersetze diesen Text durch eine echte oder passende Kundenstimme."
    },
    {
      name: "Kundin B.",
      location: "Ort",
      stars: 5,
      text: "Hier steht eine zweite Bewertung mit einem anderen Blickwinkel auf das Produkt."
    },
    {
      name: "Kunde C.",
      location: "Ort",
      stars: 4,
      text: "Hier steht eine dritte Bewertung, die natürlich und glaubwürdig formuliert ist."
    }
  ],

  // FAQ
  faqs: [
    {
      q: "Für wen ist Dein Produkt geeignet?",
      a: "Hier erklärst du kurz, welche Zielgruppe vom Produkt profitieren kann."
    },
    {
      q: "Wie funktioniert die Bestellung?",
      a: "Hier beschreibst du kurz den Kaufprozess oder verweist auf die Informationen auf der Produktseite."
    },
    {
      q: "Gibt es eine Garantie?",
      a: "Hier steht ein Hinweis zur Garantie oder Rückgabemöglichkeit, falls dein Anbieter diese anbietet."
    }
  ],

  // Footer
  footerDisclaimer: "* Diese Seite enthält Affiliate-Links. Wenn du über unsere Links kaufst, erhalten wir möglicherweise eine Provision. Für dich entstehen dadurch keine zusätzlichen Kosten.",
  footerLinks: [
    { text: "Impressum", url: "#" },
    { text: "Datenschutz", url: "#" },
    { text: "Disclaimer", url: "#" }
  ],

  // Conversion Settings
  showProgressBar: true

};

window.CONFIG = CONFIG;
