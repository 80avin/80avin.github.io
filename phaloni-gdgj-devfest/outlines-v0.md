# DevFest talk — three outlines (v0)

All three target 25–30 min and can be paced down to ~18–20 min by cutting the marked sections.
Persistent Slidev chrome on every slide: section name, slide title, `Avinash Thakur`, `current/total`, elapsed timer since start.
Tone: calm, low-stress transitions; text slaps (scale/rotate settle) for the original page scans; 2–3 funny images max.
Recurring visual motif: the nukta dot (फलोनी/फ़लोनी → नुक़्ता letters in keyboard → "one dot changes the word").

---

## Outline A — "The Chain" (chronological; closest to your current script)

**Thesis:** To read one poem, I had to rebuild four missing tools — keyboard, OCR, editor, archive.

| # | Time | Section | On screen | Say / beat |
|---|---|---|---|---|
| 1 | 0:00–2:00 | Cold open | Blank → AOCL logos briefly → show-of-hands | Dogri show-of-hands; intro (AMD/AOCL, 10s). "Phaloni — bringing Dogri literature to the surface." |
| 2 | 2:00–6:30 | How it all started | **Slap wall:** Dinu Bhai Pant original page → village/grandfather note → book-cover mosaic (100+ / 11,000+ pages) → 3 original-page scans for rhyme/satire/philosophy | The accidental poem; first language but never knew; after college; village & grandfather. Read 2 lines per beat. End: "I wanted to share it." |
| 3 | 6:30–7:30 | The name | Two giant words: फलोनी / फ़लोनी, nukta glows | Nukta pun: फूल (flower) vs फ़ूल (fool). "That dot matters — remember it." |
| 4 | 7:30–11:30 | Wall 1 — Typing | Typewriter glyph crop → GBoard InScript → hin-wx → ह्र vs ह्‌र + book crop → repo + KDE preview + mobile keyboards | Couldn't read the font; couldn't type InScript; hin-wx intuitive but drops joiners & 32 chars incl. nukta letters (callback!); built hin-wx-ext + doi-Dogr-wx from one source → 4 platforms. |
| 5 | 11:30–17:30 | Wall 2 — OCR & geometry | Tesseract header → benchmark table (logos + CER, row-by-row) → Indra overlay + its wrong text (डोगरी→होगरी) → Surya block overlay → final line boxes overlay | 100+ books / 11,000+ pages; Tesseract not eligible; benchmarked 6 engines on laptop; Indra geometry good/text bad; Surya 3.34% CER but blocks-only; 300+ hr PDF extraction + early caching aside; JSON→ALTO + text-geometry pipeline explained in 2 sentences; human audit still needed. |
| 6 | 17:30–20:00 | Wall 3 — Review editor | eScriptorium screenshot → snapping/guideline before-after → model test page | eScriptorium as human gate; my contributions: CAD snapping, guidelines, nudging, coordinates, model test CER/WER, external CLI OCR; drafts never training labels; fine-tune NO-GO honesty. |
| 7 | 20:00–25:30 | Phaloni | One-line architecture + tech logos → local studio/content repo → 4 sharp engineering facts → live demo (or screenshots) | Rust/Axum/moka/Postgres + Astro/Svelte; content as Markdown/YAML/Obsidian vault; static snapshots; Postgres only for counts; shirorekha cards; 58 poems live; demo: poem w/ word meanings, collection, Latin search, card. |
| 8 | 25:30–28:30 | Future + invitation | Roadmap list (Mahabharata translations, learn mode, TTS, community) → QR/GitHub/asks slide | Dogri needs visibility, not just slogans — why it's Khand Mitthi boli; TTS status; "no profit, I liked reading it"; help: reviews, keyboard tests, TTS, fonts. |
| 9 | 28:30–30:00 | Close | दादी ते मां couplet, clean type | Read it aloud. Thank you. |

**Cut if running late:** benchmark failure details (keep table + one Indra example), fine-tune NO-GO (one sentence), live demo → 2 fixed screenshots, architecture strip.
**Risk:** middle can feel like four talks; bridge every wall with "and that left the next problem..." line.

---

## Outline B — "From a Typewriter Page to Your Phone" (one poem's journey; pipeline-driven)

**Thesis:** Follow one page from a 1960s scan to the screen in your hand. Every stop is a problem that didn't have a working tool.

| # | Time | Section | On screen | Say / beat |
|---|---|---|---|---|
| 1 | 0:00–2:30 | Cold open + anchor | Show of hands; then **split anchor:** scanned page on left, live poem on right | Intro; "Tonight I'll show you how this page (left) became this (right). Also how I found it." |
| 2 | 2:30–6:00 | Stop 0 — Found it | Dinu Bhai Pant page slaps in; village/grandfather; cover wall; "you want X, there is Y" 3 beats | Personal story, 100+ books, 11,000+ pages. Name/nukta pun slide here (~1 min). |
| 3 | 6:00–9:30 | Stop 1 — Make it typeable | InScript vs hin-wx vs hin-wx-ext; ह्र/ह्‌र; repo + desktop/mobile layouts | Why the scan is unreadable; why keyboards fail; the two layouts; one source → 4 platforms; nukta callback. |
| 4 | 9:30–15:30 | Stop 2 — Make it searchable text | Six-engine benchmark visual; Indra overlay + bad text; Surya block vs line geometry; 2-sentence algorithm; 300+ hr aside | "I can't type 11,000 pages"; Tesseract ineligible; benchmark; Surya wins text; geometry gap; converter JSON→ALTO; geometry method; works, improvable. |
| 5 | 15:30–18:30 | Stop 3 — Make it correct | eScriptorium; snapping/guidelines; model test; human gate | Manual audit at scale; Surya + my scripts + eScriptorium; my editor features; only reviewed text is training data; NO-GO result. |
| 6 | 18:30–23:30 | Stop 4 — Make it live | Architecture one-liner + logos; content repo/studio; snapshots/search/Postgres facts; shirorekha care; demo (right side of anchor comes alive) | Phaloni two parts; 58 poems live, thousands queued; demo poem/word meanings/collection/Latin search/card. |
| 7 | 23:30–27:00 | Stop 5 — Make it last | Roadmap (Mahabharata translations, learn mode, TTS, community) → invitation slide | Visibility > slogans; Khand Mitthi boli; asks for help; "no profit, because I liked reading it." |
| 8 | 27:00–29:00 | Close | दादी ते मां couplet | Read aloud; thank you. |

**Cut if running late:** eScriptorium contribution list (keep 2 features), one benchmark engine row, live demo → screenshots.
**Strength:** one visual anchor from slide 2 to the demo; easiest outline for mixed audience to follow. **Risk:** needs the anchor screenshots ready early (scan also shown physically in slides).

---

## Outline C — "Making Dogri Visible" (argument-first / mission-led)

**Thesis:** A language doesn't stay alive through slogans; it stays alive when it is visible, typeable, readable and lovable. Here are the four kinds of work I did to make Dogri visible.

| # | Time | Section | On screen | Say / beat |
|---|---|---|---|---|
| 1 | 0:00–2:00 | Hook + claim | Show of hands → one line statement: "Dogri doesn't need only sloganeering." | Intro; the claim; "Phaloni is one part of the answer." |
| 2 | 2:00–6:00 | Proof it's worth it | "Slap wall": Dinu Bhai Pant page, grandfather/village, 3 poem beats (rhyme/satire/philosophy), cover mosaic | Same story compressed; land on "I didn't know this existed in my first language." |
| 3 | 6:00–7:00 | The name | फलोनी / फ़लोनी + nukta | Pun; nukta = smallest unit of visibility, changes the word. |
| 4 | 7:00–11:00 | Visibility 1 — Typeable | InScript → hin-wx → ह्र/ह्‌र → repo + KDE/mobile layouts | The mechanics of typing a language; why hin-wx-ext and doi-Dogr-wx matter beyond the site. |
| 5 | 11:00–16:00 | Visibility 2 — Readable (in bulk) | Benchmark table + Indra bad text + Surya blocks vs line boxes + eScriptorium | Why digitisation is hard; measured benchmark; geometry pipeline in 2 sentences; human review is the real bottleneck; eScriptorium contributions; honesty on fine-tune NO-GO. |
| 6 | 16:00–20:30 | Visibility 3 — Lovable & shareable | Phaloni demo + product care (word meanings, dictionary, collections, Latin search, cards) + minimal architecture | Show, don't architecture-first: 58 poems live, thousands waiting; then "how it's built" one strip (files/studio/snapshots/Postgres only counts). |
| 7 | 20:30–24:30 | Visibility 4 — Lasting | Roadmap; Khand Mitthi boli; TTS/fonts/volunteer asks; QR | Future scope + invitation. |
| 8 | 24:30–27:00 | Close | दादी ते मां couplet | Read aloud. End on "माऊ" (mother). |

**Cut if running late:** architecture strip entirely (ad-lib "it's a static site with a small Rust server"), benchmark details except Surya/Indra, product extras.
**Strength:** strongest non-technical audience message and DevFest "community" fit; ending is the talk's title. **Risk:** back-half is tech-heavy; needs strong section titles to keep mission thread visible.

---

## Recommendation for convergence

Start from **A** (matches your script and your energy), **steal B's split anchor** (scan ↔ live poem) for the opening and demo, and **use C's claim + Khand Mitthi close** as the final slide. Next step after you pick/merge an outline: build 2 Slidev decks (e.g. A and B) with the persistent chrome + slap animation, then converge.
