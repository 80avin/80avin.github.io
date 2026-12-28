# Phaloni — DevFest 2027 talk (Slidev)

Deck for "Phaloni — a digital home for Dogri literature" (25–30 min, afternoon).

## Run

```bash
bun install
bun run dev        # http://localhost:3030 (slides: /1 … /43, presenter: /presenter)
bun run build      # static SPA in dist/
bun run export     # PDF (needs playwright-chromium)
```

## Controls

- `→` / `Space` — next click / slide (click reveals are on slides 22 and 24)
- `P` — presenter mode with speaker notes; timer resets on page reload
- `O` — slide overview; `G` — go to slide; `D` — drawings
- Sidebar sections are clickable to jump to the first slide of that section.

## Deck shape

43 slides, light Phaloni-style theme (cream paper, terracotta accent, local Kalam/Inter/Manrope
fonts), persistent left sidebar listing all sections with an animated active highlight, plus
top bar (current section + slide title), bottom bar (Avinash Thakur · GDG Jammu · DevFest 2027),
page `n / 43`, and elapsed timer since the first slide opened.

- Slides 1–3 — Open (title + photo collage, show of hands, overview)
- Slides 4–10 — Stop 0 · Found it (poems, 100+ books, brand + small nukta pun)
- Slides 11–16 — Stop 1 · Make it typeable (typewriter font, hin-wx, ZWNJ, layouts)
- Slides 17–25 — Stop 2 · Make it searchable (11k pages, Tesseract, benchmark, Indra,
  NCERT blooper, Surya, 300+ hrs, ALTO/geometry pipeline)
- Slides 26–29 — Stop 3 · Make it correct (eScriptorium, additions, human gate)
- Slides 30–38 — Stop 4 · Make it live (architecture, content-as-files, design choices,
  verse cards with दादी ते मां card, Roman search, scan→site loop, today, demo fallback)
- Slides 39–41 — Stop 5 · Make it last (roadmap, how to help)
- Slides 42–43 — Close (visibility message, thank you + links)

Click reveals: 22 (NCERT punchline), 24 (300+ hrs note). The nukta pun on slide 10 and all
collage/entry animations play automatically on slide enter.

## Files

- `slides.md` — slides + speaker notes (`<!-- ... -->`)
- `styles/index.css` — theme, layouts, transitions, animations
- `global-top.vue` — sidebar sections + top chrome; `global-bottom.vue` — bottom chrome + timer
- `lib/` — sections list/colours, timer helpers
- `public/assets/` — copies of `assets/` used by slides; `public/fonts/` — local fonts
- `outline-v1.md`, `outline-v0.md`, `script-v0-refined.md` — planning notes
- `assets/` — source images; re-copy to `public/assets/` after adding new ones:
  `rsync -a assets/ public/assets/`
