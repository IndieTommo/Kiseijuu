# Landingpage Template

Dieses Template ist eine statische Landingpage.  
Die Inhalte werden zentral über `config.js` gepflegt, sodass die eigentliche HTML-Struktur möglichst unverändert bleiben kann.

## Dateien

- `index.html` – Grundstruktur der Landingpage
- `config.js` – Inhalte, Links, Texte und Einstellungen
- `go.html` – interne Weiterleitungsseite für CTA-Buttons
- `img/og.jpg` – Vorschaubild für Social Media / Open Graph

CTA-Buttons verlinken intern auf `go.html`.  
Diese Datei lädt die `config.js` und leitet anschließend auf den in `CONFIG.ctaUrl` hinterlegten Ziel-Link weiter.

## Pflichtfelder

In `config.js` sollten mindestens diese Werte gesetzt werden:

```js
canonical: "https://deine-domain.de/",
ctaUrl: "https://ziel-link.de/..."
```

- `canonical`: finale URL der Landingpage
- `ctaUrl`: Ziel-Link für den CTA

## Google Search Console

Für die Bestätigung in der Google Search Console empfiehlt es sich, die von Google bereitgestellte HTML-Bestätigungsdatei direkt in das Root-Verzeichnis der Seite hochzuladen.

Beispiel:

```txt
google1234567890abcdef.html
```

Die Datei muss nach dem Upload öffentlich erreichbar sein.

## Optional anpassen

Folgende Bereiche können in `config.js` angepasst werden:

- SEO: `metaTitle`, `metaDescription`, `metaKeyword`, `ogImage`
- Branding: `siteName`, `logo`
- Inhalt: `articleLabel`, `heroHeadline`, `heroSubline`, `authorName`, `authorDate`, `hookText`, `storySections`
- Produkt: `product.name`, `product.benefits`, `product.rating`, `product.ratingCount`
- CTA: `ctaText`, `ctaTextShort`, `ctaSubtext`, `ctaUrgency`, `showProgressBar`
- Redirect: `cloakPath`, falls `go.html` umbenannt wird
- Vertrauen: `trustBadges`, `reviews`, `faqs`
- Footer: `footerDisclaimer`, `footerLinks`

## Neue Landingpage erstellen

1. Template kopieren.
2. `config.js` mit den gewünschten Inhalten anpassen.
3. `img/og.jpg` durch ein passendes Vorschaubild ersetzen.
4. Optional: Google-HTML-Bestätigungsdatei ins Root-Verzeichnis legen.
5. Landingpage hochladen oder deployen.

## Hinweise

- Für normale Anpassungen reicht meistens die Bearbeitung von `config.js`.
- Die `index.html` sollte möglichst unverändert bleiben.
- Externe CTA-Links werden automatisch mit  
  `target="_blank" rel="nofollow noopener"` gesetzt.
- `go.html` muss nur geändert werden, wenn die Redirect-Logik angepasst werden soll.
