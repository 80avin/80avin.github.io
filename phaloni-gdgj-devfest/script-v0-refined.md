# Phaloni — DevFest 2027 talk script (refined v0)

> Speaker: Avinash Thakur · ~25–30 min
> `[SCREEN: ...]` = slide cue · `[PAUSE]` = let it land · Dogri lines are in Devanagari; keep English gloss small on screen.

---

Hello everyone.

A quick show of hands — इत्थे किन्ने नं जिन्हें गी डोगरी ओन्दी ऐ?
*[look around, acknowledge raised hands]*
And how many could understand what I said?
*[small talk / light laugh]*

I am Avinash Thakur, a Senior Software System Designer at AMD. I work in the AOCL team — AMD Optimizing CPU Libraries — where we work on math libraries.
`[SCREEN: AOCL GitHub org + amd.com/aocl page + AMD/AOCL logos — 10–15 seconds, don't dwell]`

Today's subject is **Phaloni** — my attempt at bringing Dogri literature to the surface. In the process I also built a Devanagari and Dogra Akkhar keyboard layout, worked on transcribing books, and a few other things.

## How it all started

It started about six years ago. I accidentally found a Dogri poem — **"शैर पैलो पैल गे"** by Pt. Dinu Bhai Pant.
`[SCREEN: original scanned page of the poem slaps on screen]`
That was the first time I came to know that Dogri literature also exists.

And that too despite Dogri being my first language. I never knew Dogri has such an impressive literature. I learnt this after college — and Dinu Bhai Pant was from a village just a few kilometres from my own. My grandfather knew him.
`[PAUSE — let the coincidence land; optional photo of village/poet if available]`

That was a surprising realisation, and I was left wondering: how did I not know about Dogri poetry for so long? Was I not attentive, or did people around me really never talk about it?

`[SCREEN: wall of book covers / library screenshot — 100+ books]`
Eventually I started searching for more. From the internet alone, over time, I collected more than a hundred books. There is poetry, prose and stories, historical content, and even academic content. 11,000+ pages.

There is content for every situation.
`[SCREEN: three original page scans slap on, one per beat. Read the Dogri lines; keep English gloss tiny.]`

- You want something that suits a kids' rhyme? We have **डुग्गर ते डोगरी** —
  *जम्मू, चम्बा, शिमला, मंडी, कुल्लू, कोट, कसोली,*
  *मिट्ठी-मिट्ठी मती प्यारी इस डुगर दी बोली।*
- You want comedy or satire? There is **दालती दा धन्दा !** —
  *सरीक दिन्दे नइयों जीन, सारी खूसी लई जमीन,*
  *नइयों खान नइयों पीन, जन्दा दालती दरौड़दा !*
- You want philosophical? There is **सब झूठा जगत पसारा** —
  *सब झूठा जगत पसारा...*
  *[pick a 2-line couplet from the poem; don't read more than two beats]*

*[PAUSE — stop the montage]*
Now, obviously, when you are reading such impressive content, you want to share it.

## The name — फलोनी vs फ़लोनी

`[SCREEN: two big words side by side — "फलोनी" and "फ़लोनी" — one dot highlighted on the second]`
Before I tell you what happened next — the name. **Phaloni**.
In Devanagari, one small dot changes everything. **फूल** is a flower. **फ़ूल** is a fool.
*[beat / pause for the chuckle]*
That dot — the nukta — matters. Remember that dot; it comes back later.
`[SCREEN: title slide — Phaloni]`

## The problem: I could type it, or I could share it

When people see the अ, आ, झ, ण from a Kolkata typewriter font, they can't read it. Or sometimes it isn't legible enough anyway.
`[SCREEN: photo/crop of lines with those typewriter glyphs]`

Best is to type it out. But have you ever tried to type Hindi on a phone or laptop?
`[SCREEN: usual GBoard Hindi InScript keyboard layout]`
I tried for years and never got used to this InScript layout.

Then I found **hin-wx** on Linux — so intuitive that you effectively type Hinglish and it becomes accurate Devanagari.
`[SCREEN: hin-wx layout]`

Problem with it? The keyboard merges glyphs: **ह् + र = ह्र** — and now people can't read it. See, the author of the book knew this; he typed it as **ह्‌र** with a zero-width non-joiner — but I couldn't. Or maybe I want to type these characters — ॅ, ॉ, ऽ, the nukta letters — and they don't exist on it.
`[SCREEN: ह्र vs ह्‌र side by side, and crop of the book's ह्‌र]`

So I made a new keyboard layout: **hin-wx-ext**. It keeps hin-wx's intuitive layout and adds the missing characters — 32 added codepoints, including the nukta letters. And a second layout, **doi-Dogr-wx**, for Dogri in Dogra Akkhar script, covering all 60 assigned Dogra codepoints.
`[SCREEN: keyboard layout repo + KDE desktop preview + Android HeliBoard/FUTO mobile screenshots]`
The Linux layout is the single source; Windows and Android layouts are generated from it, with checks so nothing drifts.
Now I can type **ह्‌र**, and I can comfortably share anything.

## The wall: 11,000+ pages

But I want to share it with the larger public — and I have 100+ books, 11,000+ pages. I can't even imagine typing all of that.

So: scan and extract text. The most popular name, **Tesseract**, wasn't even eligible for this task — it works on clean printed English, leave alone typewriter Devanagari in Kolkata style.
`[SCREEN: Tesseract repo header]`

I benchmarked a few more, on my laptop alone.
`[SCREEN: benchmark table with engine logos, CER/WER numbers. Build it up row by row.]`
Popular names like PaddleOCR failed. Even some VLMs failed. Surya 2.5 recognised these characters and gave a good result — **3.3% character error rate**.

Some of the failures are instructive. **Indra** segments every line beautifully —
`[SCREEN: Indra line overlay on the scan]`
— but it reads **"डोगरी" as "होगरी"** and **"भाषा" as "मापा"**.
`[SCREEN: scan text vs Indra text]`
Tesseract was hopeless. LightOnOCR looped. OCRia wouldn't even run on my 4 GiB GPU.
`[SCREEN: maybe a small "failed" strip; don't list every row aloud]`

And **Surya** was best at text, but it gives me JSON with **block boxes only — not lines**. I need line boxes for review.
`[SCREEN: Surya block overlay vs the lines I actually want]`

Two boring-but-real engineering notes from around here:
- Extracting page PNGs from the PDFs alone was going to take **300+ hours** on my laptop. I had to optimise it. And I cached Surya's results early, before I had anything ready, because compute is slow and I didn't want later delays.
`[SCREEN: one number "300+ hrs → (number)" or just say it; don't make a slide if it slows flow]`

So: I wrote a converter from Surya's JSON to ALTO XML, and a text-geometry pipeline. In one or two sentences: take the text Surya is confident about, find line boxes (a pinned detector / ink projection), then fix the text-to-line geometry. It works; it can be better.
`[SCREEN: Surya block overlay → final line boxes on the actual scan]`

Still, OCR isn't always right. I need to manually audit everything. Open its result in VS Code or Notepad and start editing? Easier said than done.

Here comes **eScriptorium** — a complete pipeline for transcribing books: segmentation and OCR via kraken, editing of both, and more. I don't use its OCR because it's poor quality. I use Surya for OCR, my scripts for fixing and converting Surya's output, and eScriptorium to hand-fix the issues.
`[SCREEN: eScriptorium editor screenshot]`

And while using it, I added the things I needed: CAD-like line snapping with guidelines, arrow-key nudging, manual coordinate entry, wider hit areas, testing a recognition model right from the model page with CER/WER/LER, and plugging in external OCR models as a CLI.
`[SCREEN: before/after or short gif of snapping; model test page]`

One rule I kept: Surya drafts never become training data. Only human-reviewed text does. I tried fine-tuning a model on the reviewed lines — it was a NO-GO. Not enough data yet; the human review gate stays.
`[Honest side note; 15–20 seconds max.]`

## Phaloni itself

Now the text is corrected — where does it go?

Phaloni is a two-part project:
- **`phaloni`** — the main server in Rust (Axum), moka for caching, Postgres for the database, Astro + Svelte for the frontend.
- **`phaloni-content`** — the actual content. It also works as an Obsidian vault for comfortable editing. The site, content, carousels — everything real is defined in Markdown and YAML.
`[SCREEN: architecture in one line + logos (Rust, Axum, Astro, Svelte, Postgres); two-repo diagram]`

`[Engineer slide — pick the sharpest bits]`
- Content as files; a local studio and checks; a pre-commit hook; drafts never reach readers.
- The site is pre-built as dated snapshots, so scheduled poems/seasons go live even if my machine is off.
- Postgres stores only feedback and view counts. Search is in memory. The database can't disagree with the pages.
- Verse cards are rendered at build time because browser rendering blobbed the Devanagari shirorekha.
`[SCREEN: one strip of these four; don't read the list]`

By now I have added **58 poems** to it. Many more are transcribed and waiting as drafts. Hundreds, if not thousands, remain.

`[DEMO — live site; fallback screenshots ready]`
We have collections curated in frontmatter, quotes and image-quotes, poems, proverbs, writers, books. Word-by-word meanings and dictionary popups inside poems. Search in Latin — type `phaloni` and find फलोनी.
`[Show: home → poem with word meanings → collection → search → verse card. 60–90 seconds max.]`

## Future

- Improve the content: poems, writers, books, proverbs, dictionary. Find a way to show huge content like the **Dogri Mahabharata** (many translations — poetic and prose), Ramayana, Vedanta, Upanishads.
- Improve vocabulary with inline meanings for words and phrases.
- A learning mode: hear how words sound and recite tiny stories. (Dogri TTS is still a problem — `mms-tts-dgo` was very poor; other models to try.)
- A better dictionary.
- Community features: login, favourites, collections, user-created content.

## Closing

Dogri doesn't need only sloganeering for its growth. It needs efforts that make it **visible** — so people can see for themselves why it is called **Khand Mitthi boli**.

`[SCREEN: invite slide — GitHub repos, QR code, what people can help with: review transcriptions, test keyboard layouts, Dogri TTS, fonts, more poems]`

This is a no-profit work I am doing because I liked reading it. If you'd like to help — review a poem, test the keyboard, or just read — come find me.

`[Final slide: दादी ते मां couplet — read it aloud slowly]`
*हिन्दी साड़ी दादी ऐ ते डोगरी सै मा।*
*दादी थार दादी ऐ ते माऊ थार मां।*
— वेद पाल दीप

Thank you.
