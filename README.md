# Takwijzer — Next.js project (v1.0)

## Starten
1. `npm install`   (haalt Next.js, React, Framer Motion en Tailwind op)
2. `npm run dev`   (start de site op http://localhost:3000)

## Structuur
- `app/`            → pagina's: layout, homepage, /affiliate-marketing
- `components/`     → design system (Callout, Stappenplan, ...) + gedeelde Navigatie/Footer
- `components/home/`→ homepage-secties
- `lib/routes.js`   → DE vijf officiële routes (enige waarheid)
- `lib/faq.js`      → FAQ-data (zichtbare sectie + Google-schema)
- `design/tokens.js`→ kleuren, tinten, vormen, animatie

## Regels (zie Takwijzer Merkkompas)
- Routes wijzigen alleen via lib/routes.js, na bewuste herziening
- Zo veel mogelijk server components; "use client" alleen bij animatie/interactie
- Elke nieuwe pagina langs de Merkkompas-checklist (hoofdstuk 11)
