# Alertplaats landing page

Productieklare React + TypeScript + Vite implementatie van **Variation B — “Jacht”** uit de design handoff.

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Deploy

- Publiceer de gebouwde site vanuit `dist/`
- Dankzij `base: './'` in Vite werkt de static build ook vanaf een subpad of losse upload

## Opzet

- `src/App.tsx` rendert de landing page
- `src/components/` bevat herbruikbare UI- en sectiecomponenten
- `src/content.ts` bevat de Nederlandse copy en gestructureerde sectiedata
- `src/styles.css` bevat de responsieve styling en design tokens
- CTA-, toegang- en footer-links verwijzen naar echte secties binnen de app (`#plan-gratis`, `#plan-pro`, `#gratis-start`, `#pro-start`, `#login`, `#privacy`, `#voorwaarden`, `#status`)

## Opmerking

De design handoff is gebruikt als bron voor de implementatie, maar de ruwe prototypebestanden zijn niet onderdeel van de gepubliceerde app of publieke repo.

