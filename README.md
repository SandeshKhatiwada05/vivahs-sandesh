# Vivah's Sandesh

A browser-based studio for creating and sharing Nepali wedding invitations. Pick a design, fill in your details, and export a crisp PNG or print-ready PDF — no account, no uploads.

## Features

- **Six original designs** — Marigold & Chibi, Royal Maroon, Garden Rose, Crimson & Gold, Modern Nepali, and Mithila Heritage.
- **Bilingual** — switch between English and Nepali, with self-hosted Devanagari fonts that render names and blessings properly.
- **Live 4:5 canvas** — the preview is a true 1080 × 1350 artwork, so what you see is exactly what you export.
- **PNG & PDF export** — a shareable image for WhatsApp or a single 8 × 10 inch page that fills edge to edge.
- **Private by design** — everything is composed locally in the browser.
- **Deep-linkable** — each design has its own URL via hash routing (e.g. `#/designer/mithila`).

## Tech Stack

React 19 · Vite 6 · Tailwind CSS 3 · Framer Motion · html-to-image · jsPDF · lucide-react

## Getting Started

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the dev server on `0.0.0.0:5173`   |
| `npm run build`   | Build for production into `dist/`        |
| `npm run preview` | Preview the production build             |

## Project Structure

```
src/
├── components/     # UI, canvas, illustrations, ornaments
├── data/           # Template metadata, sample & default invitation
├── hooks/          # Hash routing, invitation state, canvas scaling
├── pages/          # Home and Designer
├── styles/         # Global, print, and font styles
├── templates/      # One component per design + registry
└── utils/          # Export (PNG/PDF), formatting, localization
```

## Adding a Template

1. Create the design component in `src/templates/` (props: `{ data, language }`).
2. Register it in `src/templates/registry.js`.
3. Add its metadata to `src/data/templates.js`.

The designer, gallery, and exports pick it up automatically.

## Exports

- **PNG** — 1080 × 1350 (4:5), rendered at 2× pixel ratio.
- **PDF** — one 8 × 10 inch portrait page, same artwork with no cropping.
- **Print** — uses the browser's print dialog against a dedicated print stylesheet.
