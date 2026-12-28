---
theme: default
title: Phaloni — A digital home for Dogri literature
author: Avinash Thakur
aspectRatio: 16/9
canvasWidth: 1280
transition: fade
routerMode: history
colorSchema: light
drawings:
  enabled: true
  persist: false
defaults:
  layout: default
  transition: fade-out
class: tone-open
layout: none
section: Open
slideTitle: Phaloni
tone: open
---
<div class="full-slide title-slide tone-open">
  <div class="title-copy">
    <div class="title-event">
      <img src="/assets/logos/gdg-lockup-black.png" class="gdg-logo" alt="Google Developer Groups">
      <span class="title-event-sep">·</span>
      <img src="/assets/logos/devfest-mark.svg" class="devfest-mark" alt="DevFest">
      <span class="devfest-word">DevFest</span>
      <span class="title-event-place">Jammu · 2027</span>
    </div>
    <div class="title-dogri">फलोनी</div>
    <div class="title-latin">PHALONI</div>
    <p class="title-tag">A digital home for Dogri literature</p>
    <div class="title-byline byline-row">
      <img src="/assets/avinash-photo.jpg" class="byline-photo" alt="Avinash Thakur speaking at DevFest Jammu">
      <div>
        <div class="name">Avinash Thakur</div>
        <div class="role">Senior Software System Designer · AMD, AOCL</div>
      </div>
    </div>
    <div class="title-links">
      <img src="/assets/logos/amd-black.svg" class="logo-amd" alt="AMD">
      <span>AMD Optimizing CPU Libraries</span>
      <span>·</span>
      <img src="/assets/logos/github.svg" class="logo-sm" alt="GitHub">
      <span>github.com/80avin</span>
    </div>
  </div>

  <div class="title-collage" aria-hidden="true">
    <div class="collage-item ci-book1" style="--rot:-7deg; --delay:.10s; --lift:-7px; --sway:1.2deg;">
      <img src="/assets/poem-shaer-paelo-pael-ge-pg1.jpg" alt="">
    </div>
    <div class="collage-item ci-book2" style="--rot:6deg; --delay:.16s; --lift:6px; --sway:-1deg;">
      <img src="/assets/poem-duggar-te-dogri.png" alt="">
    </div>
    <div class="collage-item ci-main" style="--rot:1.2deg; --delay:.04s; --lift:-4px; --sway:.6deg;">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/phaloni-now.png" alt="Phaloni home page">
    </div>
    <div class="collage-item ci-orbit" style="--rot:-4deg; --delay:.22s; --lift:5px; --sway:1deg;">
      <img src="/assets/bookorbit-dogri-personal-library.png" alt="">
    </div>
    <div class="collage-item ci-old" style="--rot:7.5deg; --delay:.28s; --lift:-6px; --sway:-1.2deg;">
      <img src="/assets/old-phaloni-top.png" alt="">
    </div>
    <div class="collage-item ci-book3" style="--rot:5deg; --delay:.34s; --lift:7px; --sway:1.4deg;">
      <img src="/assets/poem-dalti-da-dhanda.png" alt="">
    </div>
  </div>
</div>

<!--
Humble intro: "I am Avinash Thakur. I work in the AOCL team at AMD — AMD Optimizing CPU Libraries — where we work on math libraries."
AOCL logos/screenshots can be mentioned briefly; don't dwell.
Today: Phaloni, my attempt at bringing Dogri literature to the surface. In the process: a Devanagari & Dogra keyboard layout, transcription work, and a few tools.
I'm not a linguist or a historian. I write math libraries by day — I just wanted to read these poems.
-->

---
layout: none
section: Open
slideTitle: Show of hands
tone: open
class: tone-open
---
<div class="full-slide show-hands tone-open">
  <div class="show-hand-inner">
    <p class="show-hand-q">इत्थे किन्ने नं जिन्हें गी डोगरी ओन्दी ऐ?</p>
    <p class="show-hand-en">Who here understands Dogri?</p>
  </div>
</div>

<!--
Greet everyone. Ask the show of hands in Dogri — "इत्थे किन्ने नं जिन्हें गी डोगरी ओन्दी ऐ?"
Then: "And how many could understand what I said?"
Small talk. Let the room respond. Don't rush this.
-->

---
layout: default
section: Open
slideTitle: The route
tone: open
class: tone-open
---

<div class="route-slide">
  <div class="eyebrow">Overview</div>
  <div class="headline">What I'll cover</div>
  <p class="lead">How I came across Dogri poetry, the tools I had to build to share it, and where Phaloni is today.</p>
  <div class="route">
    <div class="route-item" style="--t:#b45127">
      <div class="route-no">0</div>
      <div class="route-name">Found it</div>
      <div class="route-desc">One poem, near my village</div>
    </div>
    <div class="route-item" style="--t:#a97416">
      <div class="route-no">1</div>
      <div class="route-name">Make it typeable</div>
      <div class="route-desc">A keyboard for the script</div>
    </div>
    <div class="route-item" style="--t:#1c6b72">
      <div class="route-no">2</div>
      <div class="route-name">Make it searchable</div>
      <div class="route-desc">OCR and line geometry</div>
    </div>
    <div class="route-item" style="--t:#6a4277">
      <div class="route-no">3</div>
      <div class="route-name">Make it correct</div>
      <div class="route-desc">Reviewing text in eScriptorium</div>
    </div>
    <div class="route-item" style="--t:#3f6b48">
      <div class="route-no">4</div>
      <div class="route-name">Make it live</div>
      <div class="route-desc">Building Phaloni</div>
    </div>
    <div class="route-item" style="--t:#b45127">
      <div class="route-no">5</div>
      <div class="route-name">Make it last</div>
      <div class="route-desc">What's next, and how to help</div>
    </div>
  </div>
</div>

<!--
"This afternoon: one accidental poem, what stood between me and sharing it, and the site at the end."
Keep this to ~20 seconds. It orients the room for the technical middle.
-->

---
layout: none
section: Stop 0 — Found it
slideTitle: Found it
tone: stop0
---

<div class="full-slide divider tone-stop0">
  <div class="stop-no">0</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 0</div>
  <h1 class="stop-title">Found it</h1>
  <p class="stop-sub">Six years ago, one accidental poem.</p>
</div>

<!--
Let the slide breathe for a second. Start the story.
-->

---
layout: default
section: Stop 0 — Found it
slideTitle: शैह्‌र पैह्‌लो पैह्‌ल गे
tone: stop0
class: tone-stop0
---

<div class="split-page">
  <div class="poem-copy">
    <div class="eyebrow">The poem that started it</div>
    <div class="dogri poem-title-big">शैह्‌र पैह्‌लो पैह्‌ल गे</div>
    <p class="poem-credit"><span class="dogri">दीनू भाई 'पंत'</span> · Pt. Dinu Bhai Pant</p>
    <p class="gloss">Found by accident, six years ago. The first time I knew Dogri literature existed.</p>
  </div>
  <div class="poem-scan-wrap">
    <figure class="scan-frame slap" style="--rot: 1.4deg;">
      <img class="scan-page" src="/assets/poem-shaer-paelo-pael-ge-pg1.jpg" alt="Original printed page of शैह्‌र पैह्‌लो पैह्‌ल गे by Dinu Bhai Pant">
    </figure>
  </div>
</div>

<!--
Read the title and two lines from the page.
Story (spoken, not on screen): despite Dogri being my first language, I never knew Dogri literature existed.
Dinu Bhai Pant was from a village just a few kilometres from mine. My grandfather knew him.
That was the surprising realisation: how did I not know? Was I not attentive, or did people around me never talk about it?
Pause here. Don't put the grandfather line on a slide — say it over the poem.
-->

---
layout: default
section: Stop 0 — Found it
slideTitle: The collection
tone: stop0
class: tone-stop0
---

<div class="collage-slide">
  <div class="collage-copy">
    <div class="eyebrow">The search</div>
    <div class="stat-big">100+</div>
    <div class="stat-label">books collected</div>
    <div class="stat-big">11,000+</div>
    <div class="stat-label">pages</div>
    <p class="small muted">Poetry · prose · history · academic</p>
  </div>
  <div class="collage-imgs">
    <div class="shot browser main-shot">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/bookorbit-dogri-personal-library.png" alt="BookOrbit Dogri library with 109 books">
    </div>
    <div class="shot mini-shot slap" style="--rot: -3deg;">
      <img src="/assets/archive_org.png" alt="Archive.org search results for Dogri books">
    </div>
  </div>
</div>

<!--
"Eventually I started searching for more. From the internet alone I collected more than a hundred books — poetry, prose, history, academic."
Point at the library: "There is content for every situation."
Transition: "And when you read something like this, you want to share it."
-->

---
layout: default
section: Stop 0 — Found it
slideTitle: डुग्गर ते डोगरी
tone: stop0
class: tone-stop0
---

<div class="split-page">
  <div class="poem-scan-wrap">
    <figure class="scan-frame slap" style="--rot: -1.2deg;">
      <img class="scan-page" src="/assets/poem-duggar-te-dogri.png" alt="Original printed page of डुग्गर ते डोगरी">
    </figure>
  </div>
  <div class="poem-copy">
    <div class="eyebrow">You want a kids' rhyme?</div>
    <div class="dogri poem-title-big">डुग्गर ते डोगरी</div>
    <p class="poem-credit">Raghunath Singh Samyal</p>
    <div class="quote-lines">
      जम्मू, चम्बा, शिमला, मंडी, कुल्लू, कोट, कसोली,<br>
      मिट्ठी-मिट्ठी मती प्यारी इस डुगर दी बोली।
    </div>
    <p class="gloss">“Sweet, sweet, dear is this Duggar's tongue.”</p>
  </div>
</div>

<!--
"There is content for every situation." Beat 1 of 3 — read the two lines aloud. Click to reveal the lines and gloss so the audience can follow.
Stop after three beats; don't turn it into a list.
-->

---
layout: default
section: Stop 0 — Found it
slideTitle: दालती दा धंदा
tone: stop0
class: tone-stop0
---

<div class="split-page">
  <div class="poem-scan-wrap">
    <figure class="scan-frame slap" style="--rot: 1.1deg;">
      <img class="scan-page" src="/assets/poem-dalti-da-dhanda.png" alt="Original printed page of दालती दा धंदा">
    </figure>
  </div>
  <div class="poem-copy">
    <div class="eyebrow">You want satire?</div>
    <div class="dogri poem-title-big">दालती दा धंदा</div>
    <p class="poem-credit">Pandit Hardatt Shastri</p>
    <div class="quote-lines">
      सरीक दिन्दे नइयों जीन, सारी खूसी लई जमीन,<br>
      नइयों खान नइयों पीन, जन्दा दालती दरौड़दा !
    </div>
    <p class="gloss">“A court affair: paternal kin took his land and won't let him live — satire on his court ordeal.”</p>
  </div>
</div>

<!--
Beat 2 of 3 — satire. Read the two lines with a tiny deadpan pause; the material does the work.
-->

---
layout: default
section: Stop 0 — Found it
slideTitle: मनै दा पटारु
tone: stop0
class: tone-stop0
---

<div class="split-page">
  <div class="poem-scan-wrap">
    <figure class="scan-frame slap" style="--rot: -1.4deg;">
      <img class="scan-page" src="/assets/poem-mani-da-pattar.png" alt="Original printed page of मनै दा पटारु by Parmanand Almast">
    </figure>
  </div>
  <div class="poem-copy">
    <div class="eyebrow">You want philosophy?</div>
    <div class="dogri poem-title-big">मनै दा पटारु</div>
    <p class="poem-credit">Parmanand ‘Almast’</p>
    <div class="quote-lines">
      मनै दा पटारु दस्सां कियां खोल्ली खोलियै ?<br>
      भुम्मनु गै उडरदे न रुम्बलू फरोलियै ।
    </div>
    <p class="gloss">“How do I open the chest of my mind? Unravelling it, everything just flies away.”</p>
  </div>
</div>

<!--
Beat 3 of 3 — philosophy. Read the lines, then stop the montage: "Now, obviously, when you are reading such impressive content, you want to share it."
-->

---
layout: none
section: Stop 0 — Found it
slideTitle: The name
tone: stop0
class: tone-stop0
---

<div class="full-slide name-v2 tone-stop0">
  <div class="brand-lockup">
    <div class="eyebrow">The name</div>
    <div class="brand-dogri dogri">फलोनी</div>
    <div class="brand-latin">PHALONI</div>
    <p class="brand-tag">A digital home for Dogri literature</p>
  </div>

  <aside class="pun-card">
    <div class="pun-kicker">A small detail in the name</div>
    <div class="pun-pair">
      <div class="pun-word-wrap">
        <span class="dogri pun-word-sm">फलोनी</span>
        <span class="pun-label">Phaloni</span>
      </div>
      <div class="pun-word-wrap">
        <span class="dogri pun-word-sm"><span class="nukta-letter">फ़</span>लोनी</span>
        <span class="pun-label">Faloni</span>
      </div>
    </div>
    <div class="pun-fruits">
      <span class="dogri">फूल</span> <em>flower</em>
      <span class="pun-dot">·</span>
      <span class="dogri">फ़ूल</span> <em>fool</em>
    </div>
    <p class="pun-note">One dot — the <strong>nukta</strong> — changes the word.</p>
  </aside>
</div>

<!--
The main point is the name and the brand: फलोनी / PHALONI.
Then the small side pun on the right: "In Devanagari, one small dot changes everything: फूल is a flower, फ़ूल is a fool."
Pause for the laugh. "Remember that dot; it comes back later."
-->

---
layout: none
section: Stop 1 — Make it typeable
slideTitle: Make it typeable
tone: stop1
---

<div class="full-slide divider tone-stop1">
  <div class="stop-no">1</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 1</div>
  <h1 class="stop-title">Make it typeable</h1>
  <p class="stop-sub">The first problem was the script itself.</p>
</div>

<!--
"Obviously, when you are reading such impressive content, you want to share it. But..."
-->

---
layout: default
section: Stop 1 — Make it typeable
slideTitle: Can you read this?
tone: stop1
class: tone-stop1
---

<div class="glyph-slide">
  <div class="eyebrow">The first wall</div>
  <div class="headline">Can you read this?</div>
  <div class="scan-frame glyph-scan slap" style="--rot: -0.7deg;">
    <img src="/assets/example-kolkata-script-characters-jaago-duggar-pattar.png" alt="Crop of a Kolkata-typewriter Dogri page">
  </div>
  <p class="lead glyph-note">Kolkata-typewriter Devanagari — hard to read, often barely legible.</p>
</div>

<!--
"When people see the अ, आ, झ, ण from a Kolkata typewriter font, they can't read it. Sometimes it isn't legible enough anyway."
Optionally ask the audience: "Can anyone read this word?"
-->

---
layout: default
section: Stop 1 — Make it typeable
slideTitle: Typing Hindi
tone: stop1
class: tone-stop1
---

<div class="typing-slide">
  <div>
    <div class="eyebrow">The obvious fix</div>
    <div class="typing-big">Have you tried<br>typing Hindi on<br>a laptop?</div>
  </div>
  <div class="typing-side">
    <div class="label">What I tried</div>
    <p class="strike">InScript keyboard.</p>
    <p>On a phone, on a laptop — for years.</p>
    <p style="margin-top: 14px;">Never got used to it.</p>
  </div>
</div>

<!--
"Best is to type it out. But have you ever tried to type Hindi on a phone or laptop?"
Ask for a show of hands if it fits: "Who has tried typing Hindi on a laptop?"
I tried the InScript layout for years and never got used to it.
-->

---
layout: default
section: Stop 1 — Make it typeable
slideTitle: hin-wx
tone: stop1
class: tone-stop1
---

<div class="hinwx-slide">
  <div>
    <div class="eyebrow">Then I found hin-wx</div>
    <div class="headline sm">Type Hinglish.<br>Get Devanagari.</div>
    <p class="lead" style="font-size: 18px;">A phonetic Wx layout on QWERTY — intuitive, for the first time.</p>
    <ul class="feature-list">
      <li><strong>Type the sound; get the glyph.</strong></li>
      <li><strong>Works on Linux</strong> — hin-wx.</li>
    </ul>
  </div>
  <div>
    <div class="browser-frame hinwx-shot">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/hin-wx-kde-preview.png" alt="KDE keyboard preview of hin-wx layout">
    </div>
  </div>
</div>

<!--
"Then I found hin-wx on Linux — so intuitive that you effectively type Hinglish and it becomes accurate Devanagari."
Point at the keyboard; the layout is the point.
-->

---
layout: default
section: Stop 1 — Make it typeable
slideTitle: Almost perfect
tone: stop1
class: tone-stop1
---

<div class="almost-slide">
  <div class="eyebrow">Trying hin-wx</div>
  <div class="headline sm" style="margin-bottom: 4px;">What hin-wx was missing.</div>
  <div class="compare-row">
    <div class="compare-card bad">
      <div class="dogri">शैह्र</div>
      <div class="compare-label">What the keyboard gives me — <b>merged</b></div>
    </div>
    <div class="compare-card good">
      <div class="dogri">शैह्‌र</div>
      <div class="compare-label">What the author wrote — <b>with ZWNJ</b></div>
    </div>
  </div>
  <div class="chips-row">
    <span class="missing-caption">Also missing</span>
    <span class="chip mono">ZWNJ</span>
    <span class="chip mono">ZWJ</span>
    <span class="chip dogri">क़ ख़ ग़ ज़ ड़ ढ़ फ़</span>
    <span class="chip dogri">ॅ ॉ ऽ</span>
    <span class="chip">₹ · Vedic signs</span>
  </div>
  <p class="gloss" style="margin-top: 14px; max-width: 820px;">The keyboard merges glyphs: ह् + र becomes ह्र. The author knew — he typed ह्‌र — but I couldn't.</p>
</div>

<!--
"Problem with it? The keyboard merges glyphs: ह् + र = ह्र — and now people can't read it."
"The author knew; he typed it with a zero-width non-joiner as ह्‌र — but I couldn't. And these characters don't exist on it: the nukta letters, short vowels, joiner controls."
Callback: "Remember the dot? The nukta letters are part of what was missing."
-->

---
layout: default
section: Stop 1 — Make it typeable
slideTitle: hin-wx-ext + doi-Dogr-wx
tone: stop1
class: tone-stop1
---

<div class="fix-slide">
  <div>
    <div class="eyebrow">The fix</div>
    <div class="fix-title"><span class="dogri">hin-wx-ext</span> + <span class="dogri">doi-Dogr-wx</span></div>
    <ul class="feature-list">
      <li>Keeps hin-wx; adds <strong>32 missing codepoints</strong> — nukta letters included.</li>
      <li>A second layout for <strong>Dogra Akkhar</strong>: all 60 assigned codepoints.</li>
      <li><strong>One Linux xkb source</strong> → Windows, HeliBoard, FUTO, generated previews.</li>
      <li>Coverage and drift checked automatically.</li>
    </ul>
  </div>
  <div class="fix-collage">
    <div class="browser-frame fix-kde">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/hin-wx-ext-kde-preview.png" alt="KDE keyboard preview of hin-wx-ext layout">
    </div>
    <div class="browser-frame fix-repo">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/hindi-dogri-keyboard-layout-repo.png" alt="hindi-dogri-keyboard-layouts GitHub repository">
    </div>
    <div class="fix-phone">
      <img src="/assets/futo-mobile.png" alt="FUTO Keyboard mobile preview of hin-wx-ext">
    </div>
  </div>
</div>

<!--
"So I made a new keyboard layout: hin-wx-ext — keeps hin-wx's intuitive layout and adds the missing characters. And doi-Dogr-wx for Dogri in Dogra script."
"The Linux layout is the single source; Windows and Android layouts are generated from it, with checks so nothing drifts."
Now I can type शैह्‌र — and share anything.
-->

---
layout: none
section: Stop 2 — Make it searchable
slideTitle: Make it searchable
tone: stop2
---

<div class="full-slide divider tone-stop2">
  <div class="stop-no">2</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 2</div>
  <h1 class="stop-title">Make it searchable</h1>
  <p class="stop-sub">11,000 pages can't be typed by hand.</p>
</div>

<!--
"But I want to share it with the larger public — and I have 100+ books, 11,000+ pages. I can't even imagine typing all of that."
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: 11,000+ pages
tone: stop2
class: tone-stop2
---

<div class="scale-slide">
  <div class="eyebrow">The second wall</div>
  <div class="scale-grid">
    <div>
      <div class="stat-mega">11,000+</div>
      <div class="stat-label">pages in scanned books</div>
    </div>
    <div>
      <div class="stat-mega">100+</div>
      <div class="stat-label">books collected</div>
    </div>
  </div>
  <p class="lead">I can't type all of that by hand.</p>
  <div class="page-strip">
    <div class="strip-thumb" style="--rot: -2deg;"><img src="/assets/poem-shaer-paelo-pael-ge-pg1.jpg" alt=""></div>
    <div class="strip-thumb" style="--rot: 1.5deg;"><img src="/assets/poem-duggar-te-dogri.png" alt=""></div>
    <div class="strip-thumb" style="--rot: -1deg;"><img src="/assets/poem-dalti-da-dhanda.png" alt=""></div>
    <div class="strip-thumb" style="--rot: 2deg;"><img src="/assets/poem-mani-da-pattar.png" alt=""></div>
    <div class="strip-thumb" style="--rot: -1.5deg;"><img src="/assets/poem-shaer-paelo-pael-ge/img_5_1700222220203.jpg" alt=""></div>
  </div>
</div>

<!--
Set the scale. "So: scan and extract text."
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: Tesseract
tone: stop2
class: tone-stop2
---

<div class="tess-slide">
  <div class="eyebrow">The obvious first choice</div>
  <div class="tess-card">
    <div class="tess-name">Tesseract</div>
    <div class="tess-badge">NOT ELIGIBLE</div>
  </div>
  <div class="tess-sub">The most popular name in OCR</div>
  <p class="lead">Built for clean printed English — leave alone typewriter Devanagari in Kolkata style.</p>
</div>

<!--
"The most popular name, Tesseract, wasn't even eligible for this task — it works on clean printed English, leave alone typewriter Devanagari."
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: Benchmark
tone: stop2
class: tone-stop2
---

<div class="bench-slide">
  <div class="bench-head">
    <div>
      <div class="eyebrow" style="margin-bottom: 8px;">OCR · measured on my laptop</div>
      <div class="bench-title">Six engines. One hand-corrected paragraph.</div>
    </div>
    <div class="bench-legend">
      one page-3 paragraph · 868 chars / 157 words<br>
      RTX 3050 Ti · 4 GiB · lower error is better
    </div>
  </div>
  <div class="bench-table">
    <div class="bench-row head">
      <div>Engine</div>
      <div>Character error rate (CER)</div>
      <div style="text-align:right">CER</div>
      <div style="text-align:right">WER</div>
      <div>Speed / verdict</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">Surya 2.5<span>surya-ocr 0.24 · GGUF</span></div>
      <div class="bar-track"><div class="bar-fill" style="width: 24%; background: var(--accent); opacity: 1;"></div></div>
      <div class="bench-val">3.34%</div>
      <div class="bench-val" style="font-size:15px; color:var(--ink-soft);">12.74%</div>
      <div class="bench-note">6–35 s/page · GPU</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">PaddleOCR-VL<span>3.8.0</span></div>
      <div class="bar-track"><div class="bar-fill" style="width: 47%;"></div></div>
      <div class="bench-val">6.57%</div>
      <div class="bench-val" style="font-size:15px; color:var(--ink-soft);">26.11%</div>
      <div class="bench-note">124–717 s/page · CPU</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">MinerU2.5-Pro<span>1.2B · transformers</span></div>
      <div class="bar-track"><div class="bar-fill" style="width: 58%;"></div></div>
      <div class="bench-val">8.06%</div>
      <div class="bench-val" style="font-size:15px; color:var(--ink-soft);">26.75%</div>
      <div class="bench-note">10–73 s/page · GPU</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">Indra 1.2.0<span>ONNX · word boxes</span></div>
      <div class="bar-track"><div class="bar-fill" style="width: 87%;"></div></div>
      <div class="bench-val">12.21%</div>
      <div class="bench-val" style="font-size:15px; color:var(--ink-soft);">43.95%</div>
      <div class="bench-note">0.2–0.7 s/page · fastest</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">LightOnOCR-2-1B<span>plain variant</span></div>
      <div class="bar-track"></div>
      <div class="bench-val">—</div>
      <div class="bench-val">—</div>
      <div class="bench-note fail">failed — repetition loop</div>
    </div>
    <div class="bench-row">
      <div class="bench-engine">OCRia-1 Q8_0<span>4.8 + 0.6 GiB weights</span></div>
      <div class="bar-track"></div>
      <div class="bench-val">—</div>
      <div class="bench-val">—</div>
      <div class="bench-note fail">not runnable on 4 GiB</div>
    </div>
  </div>
  <p class="bench-foot">Caveats: the reference is a corrected Surya draft (it favours Surya); GPU/CPU devices differ. LightOnOCR never emitted the reference paragraph; OCRia could not load.</p>
</div>

<!--
"I benchmarked a few on my laptop alone."
Walk the table top to bottom, don't read every number: popular names failed; even some VLMs failed; Indra is cheapest and has the best geometry but mutates words; Surya 2.5 recognised these characters and gave 3.3% CER.
Honesty: the reference paragraph is a hand-corrected Surya draft, so it biases toward Surya; devices differ.
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: Indra
tone: stop2
class: tone-stop2
---

<div class="evidence-split">
  <div>
    <figure class="evidence-img tall" style="--rot: -1.2deg;">
      <img src="/assets/benchmark/crop-indra-page03.png" alt="Indra OCR line segmentation overlay on the scanned page">
    </figure>
  </div>
  <div class="evidence-copy">
    <div class="eyebrow">Indra 1.2.0</div>
    <div class="headline sm">Perfect lines.<br>Wrong words.</div>
    <div class="error-pair"><span class="wrong">होगरी</span><span class="arrow">→</span><span class="right">डोगरी</span></div>
    <div class="error-pair"><span class="wrong">मापा</span><span class="arrow">→</span><span class="right">भाषा</span></div>
    <div class="stat-strip">
      <span class="stat-pill">CER <b>12.2%</b></span>
      <span class="stat-pill">WER <b>44.0%</b></span>
      <span class="stat-pill"><b>0.2–0.7</b> s/page</span>
      <span class="stat-pill"><b>0.59</b> GiB</span>
    </div>
    <p class="lead">The fastest engine, and the only one with usable per-line boxes. It just can't read the script.</p>
  </div>
</div>

<!--
"Some failures are instructive. Indra segments every line beautifully — look at the green boxes — but it reads 'डोगरी' as 'होगरी' and 'भाषा' as 'मापा'."
Deadpan. Let the audience see the overlay then the wrong words.
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: NCERT · Bhasha Sangam
tone: stop2
class: tone-stop2
---

<div class="evidence-split flip">
  <div class="evidence-copy">
    <div class="eyebrow">Meanwhile, in an NCERT textbook</div>
    <div class="headline sm">Bhasha Sangam — Dogri.</div>
    <p class="lead">A page from NCERT's Bhasha Sangam book for Dogri.</p>
    <div v-click class="punchline">“Indra still wrote better Dogri.”</div>
  </div>
  <div>
    <div class="browser-frame ncert-shot">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/ncert-bhasha-sangam-bad-dogri.png" alt="NCERT Bhasha Sangam Dogri page">
    </div>
  </div>
</div>

<!--
"I recently saw a page from NCERT's Bhasha Sangam book for Dogri — it's a mix of Punjabi, Hindi, and messed-up Dogri."
Don't list the words on screen; read ONE sentence from the Dogri column deadpan (e.g. "थोआडा मों के ऐ" / "मेरा नां मुकेश ए"), pause, then click the punchline.
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: Surya 2.5
tone: stop2
class: tone-stop2
---

<div class="evidence-split">
  <div>
    <figure class="evidence-img tall" style="--rot: 1deg;">
      <img src="/assets/benchmark/crop-surya-page03.png" alt="Surya OCR block detection overlay on the scanned page">
    </figure>
  </div>
  <div class="evidence-copy">
    <div class="eyebrow">Surya 2.5 · the winner on text</div>
    <div class="headline sm">Right words.<br>Block boxes.</div>
    <div class="stat-strip">
      <span class="stat-pill">CER <b>3.3%</b></span>
      <span class="stat-pill">WER <b>12.7%</b></span>
      <span class="stat-pill">Kolkata typewriter — read</span>
    </div>
    <div class="need-row">
      <div class="need-box">
        <b>What Surya gives</b>
        JSON with one block box around the whole paragraph.
      </div>
      <div class="need-box hot">
        <b>What I need</b>
        Line boxes — one per line — to review text in an editor.
      </div>
    </div>
    <p class="lead mt-16" style="font-size: 17px;">No engine tested replaces the human review gate.</p>
  </div>
</div>

<!--
"Surya was best at text — 3.3% CER — but it gives JSON with block boxes only, not lines. I need line boxes for review."
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: 300+ hours
tone: stop2
class: tone-stop2
---

<div class="hours-slide">
  <div class="eyebrow">A practical problem</div>
  <div class="mono-mega">300<span>+</span> hrs</div>
  <p class="lead">to extract page PNGs from PDFs on my laptop</p>
  <div class="progress-demo">
    <span>extract</span>
    <div class="track"><div class="bar"></div></div>
    <span>0.4%</span>
  </div>
  <p class="small muted" v-click>So I optimised it. And I cached Surya's results early — before anything else was ready — because compute is slow and I didn't want later delays.</p>
</div>

<!--
"Extracting page PNGs from the PDFs alone was going to take 300+ hours on my laptop. I had to optimise it."
"Also: I cached Surya's results early, before I had anything ready, because compute is slow and I didn't want delays later."
This is the honest engineering reality beat; keep it light and quick.
-->

---
layout: default
section: Stop 2 — Make it searchable
slideTitle: Surya → ALTO
tone: stop2
class: tone-stop2
---

<div class="pipe-slide">
  <div class="eyebrow">Text geometry</div>
  <div class="headline sm">From JSON to line boxes.</div>
  <div class="pipe">
    <div class="pipe-node">
      <div class="num">01</div>
      <div class="ttl">Surya JSON</div>
      <div class="desc">Accurate text, block-level boxes.</div>
    </div>
    <div class="pipe-arrow">→</div>
    <div class="pipe-node">
      <div class="num">02</div>
      <div class="ttl">Convert + fix geometry</div>
      <div class="desc">Find line boxes (pinned detector / ink projection), then align text to lines.</div>
    </div>
    <div class="pipe-arrow">→</div>
    <div class="pipe-node">
      <div class="num">03</div>
      <div class="ttl">ALTO XML</div>
      <div class="desc">Page layout + text, ready for review.</div>
    </div>
    <div class="pipe-arrow">→</div>
    <div class="pipe-node">
      <div class="num">04</div>
      <div class="ttl">eScriptorium</div>
      <div class="desc">Human correction, line by line.</div>
    </div>
  </div>
  <div class="pipe-quote">“It works. It can be better.”</div>
</div>

<!--
"I wrote a converter from Surya's JSON to ALTO XML, and a text-geometry pipeline: take Surya's text, find line boxes with a pinned detector or ink projection, then repair text-to-line geometry. It works; it can be better."
Two sentences. Don't go deeper unless someone asks.
-->

---
layout: none
section: Stop 3 — Make it correct
slideTitle: Make it correct
tone: stop3
---

<div class="full-slide divider tone-stop3">
  <div class="stop-no">3</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 3</div>
  <h1 class="stop-title">Make it correct</h1>
  <p class="stop-sub">OCR output needed review.</p>
</div>

<!--
"Still, OCR isn't always right. I need to manually audit everything."
-->

---
layout: default
section: Stop 3 — Make it correct
slideTitle: eScriptorium
tone: stop3
class: tone-stop3
---

<div class="esc-slide">
  <div class="eyebrow">The human gate</div>
  <div class="headline sm">eScriptorium</div>
  <p class="esc-sub">I use its editor, not its OCR: Surya drafts + my converter → eScriptorium to hand-fix.</p>
  <div class="browser-frame esc-shot">
    <div class="browser-bar"><i></i><i></i><i></i></div>
    <img src="/assets/escriptorium-transcription.png" alt="eScriptorium transcription editor with page scan and text panel">
  </div>
</div>

<!--
"Shall I open the result in VS Code or Notepad and start editing? Easier said than done."
"Here comes eScriptorium — a complete transcription pipeline: segmentation, OCR via kraken, editing. I don't use its OCR because it's poor quality; I use Surya for OCR, my scripts for fixing and converting, and eScriptorium to hand-fix."
-->

---
layout: default
section: Stop 3 — Make it correct
slideTitle: What I added
tone: stop3
class: tone-stop3
---

<div class="cards-slide">
  <div class="eyebrow">Using it every day, I needed a few things</div>
  <div class="headline sm">What I added to eScriptorium.</div>
  <div class="cards-grid">
    <div class="card">
      <div class="card-no">01</div>
      <div class="card-title">CAD-style snapping + guidelines</div>
      <div class="card-desc">Line ends snap to nearby x/y and page axes; guide lines handle a skewed page.</div>
    </div>
    <div class="card">
      <div class="card-no">02</div>
      <div class="card-title">Arrow nudging + coordinates</div>
      <div class="card-desc">1 px / Shift-10 px, or type exact u/v coordinates for a selected line.</div>
    </div>
    <div class="card">
      <div class="card-no">03</div>
      <div class="card-title">Test a model in the page</div>
      <div class="card-desc">Non-destructive preview with CER · WER · LER against reviewed text.</div>
    </div>
    <div class="card">
      <div class="card-no">04</div>
      <div class="card-title">External OCR via CLI</div>
      <div class="card-desc">Plug in Surya — or any model — as a recognizer, with a guarded subprocess.</div>
    </div>
  </div>
  <p class="roadmap-note">Changes on my eScriptorium checkout — made while using it on Dogri books.</p>
</div>

<!--
"And while using it, I added the things I needed: CAD-like snapping and guidelines, arrow-key nudging, manual coordinates, testing a model right from the page with CER/WER/LER, and plugging in external OCR models as a CLI."
Don't claim upstream merge — say "changes on my eScriptorium branch."
-->

---
layout: default
section: Stop 3 — Make it correct
slideTitle: The human gate
tone: stop3
class: tone-stop3
---

<div class="gate-slide">
  <div class="eyebrow">One rule I kept</div>
  <div class="gate-big">Surya drafts are <em>never</em> training labels.</div>
  <div class="finetune">
    <div class="ft-bar-wrap">
      <div class="small muted" style="margin-bottom: 10px;">Held-out character error rate (lower is better)</div>
      <div class="ft-row">
        <span class="label">First fine-tune</span>
        <div class="ft-track"><div class="ft-fill" style="width: 48%;"></div></div>
        <span class="ft-val">0.48</span>
      </div>
      <div class="ft-row">
        <span class="label">Devanagari base</span>
        <div class="ft-track"><div class="ft-fill second" style="width: 77%;"></div></div>
        <span class="ft-val">0.77</span>
      </div>
    </div>
    <div class="nogo">NO-GO</div>
  </div>
  <p class="lead">Only human-reviewed text becomes training data. Not enough reviewed lines yet — the human gate stays.</p>
</div>

<!--
"One rule I kept: Surya drafts never become training data. Only human-reviewed text does."
"I tried fine-tuning a model on reviewed lines — it was a NO-GO; worse than the first try. Not enough data yet. The human review gate stays."
Honest, 15–20 seconds.
-->

---
layout: none
section: Stop 4 — Make it live
slideTitle: Make it live
tone: stop4
---

<div class="full-slide divider tone-stop4">
  <div class="stop-no">4</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 4</div>
  <h1 class="stop-title">Make it live</h1>
  <p class="stop-sub">How the corrected text gets to readers.</p>
</div>

<!--
"Now the text is corrected — where does it go?"
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Architecture
tone: stop4
class: tone-stop4
---

<div class="arch-slide">
  <div class="eyebrow">Phaloni</div>
  <div class="headline sm">Two repositories.</div>
  <div class="arch-grid">
    <div class="arch-box">
      <div class="arch-kind">Content</div>
      <h3>phaloni-content</h3>
      <div class="arch-logos">
        <span class="lg">Markdown + YAML</span>
        <span class="lg">Obsidian vault</span>
      </div>
      <p>One file per poem, writer, book, collection. Drafts stay private; content is edited only here.</p>
    </div>
    <div class="arch-arrow">⟷</div>
    <div class="arch-box">
      <div class="arch-kind">Code</div>
      <h3>phaloni</h3>
      <div class="arch-logos">
        <span class="lg"><img src="/assets/logos/rust.svg" alt="">Rust</span>
        <span class="lg">Axum</span>
        <span class="lg">moka</span>
        <span class="lg"><img src="/assets/logos/postgresql.svg" alt="">Postgres</span>
        <span class="lg"><img src="/assets/logos/astro.svg" alt="">Astro</span>
        <span class="lg"><img src="/assets/logos/svelte.svg" alt="">Svelte</span>
      </div>
      <p>Checks and builds the archive into dated static snapshots; the Rust server serves them.</p>
    </div>
  </div>
  <div class="arch-flow"><b>phaloni-content</b> → check + build → <b>dated snapshots</b> → Rust / Axum → reader &nbsp;·&nbsp; Postgres holds only feedback and view counts</div>
</div>

<!--
"Phaloni is a two-part project: phaloni — the server in Rust/Axum, moka cache, Postgres, Astro + Svelte frontend; and phaloni-content — the actual content, which also works as an Obsidian vault. Everything real is Markdown and YAML."
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Content is files
tone: stop4
class: tone-stop4
---

<div class="files-slide">
  <div>
    <div class="eyebrow">phaloni-content</div>
    <div class="headline sm">Content is Markdown and YAML.</div>
    <ul class="feature-list">
      <li>One Markdown file per poem, writer, book — with frontmatter.</li>
      <li><strong>draft → review → ready</strong> + <span class="mono">publish_at</span>.</li>
      <li>Local studio, checker with diagnostics, pre-commit hook.</li>
      <li>Doubles as an <strong>Obsidian vault</strong>.</li>
    </ul>
    <p class="files-meta">Yes — that's the same poem from the opening.</p>
  </div>
  <div class="files-shot">
    <img src="/assets/obsidian-workflow.png" alt="Obsidian editor showing phaloni-content poem frontmatter and text">
  </div>
</div>

<!--
"Content as files; a local studio and checks; a pre-commit hook; drafts never reach readers. It also works as an Obsidian vault for editing."
Point at the title — it's शैह्‌र पैह्‌लो पैह्‌ल गे, the same poem. Nice full circle.
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Boring on purpose
tone: stop4
class: tone-stop4
---

<div class="cards-slide">
  <div class="eyebrow">How the site is built</div>
  <div class="headline sm">A few design choices.</div>
  <div class="cards-grid">
    <div class="card">
      <div class="card-no">01</div>
      <div class="card-title">Dated static snapshots</div>
      <div class="card-desc">The build pre-renders the site as it will look on future days. Scheduled poems go live even if my laptop is off.</div>
    </div>
    <div class="card">
      <div class="card-no">02</div>
      <div class="card-title">Postgres only for counts</div>
      <div class="card-desc">Feedback and view counts. Not content.</div>
    </div>
    <div class="card">
      <div class="card-no">03</div>
      <div class="card-title">Search in memory</div>
      <div class="card-desc">The database can't disagree with the pages if it holds no content.</div>
    </div>
    <div class="card">
      <div class="card-no">04</div>
      <div class="card-title">Public view by allowlist</div>
      <div class="card-desc">A new field stays private until someone adds it to the public list.</div>
    </div>
  </div>
</div>

<!--
Pick the sharpest bits: "The site is pre-built as dated snapshots, so scheduled poems/seasons go live even if my machine is off."
"Postgres stores only feedback and view counts; search is in memory — the database can't disagree with the pages."
"Public view is built from an allowlist — drafts and private fields never leak."
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Shirorekha-safe cards
tone: stop4
class: tone-stop4
---

<div class="craft-slide">
  <div>
    <div class="eyebrow">A small detail</div>
    <div class="headline sm">Verse cards</div>
    <p class="lead" style="font-size: 19px;">Verse cards are measured and rendered at build time — node-canvas + Sharp.</p>
    <p class="gloss mt-16">Browser rasterisers bled the Devanagari headline at card sizes; resvg broke letter spacing. So the cards are rendered ahead of time, not in the browser.</p>
  </div>
  <div class="card-show">
    <img src="/assets/card-dadi-te-maan.png" alt="Quote card of दादी ते मां rendered by Phaloni">
  </div>
</div>

<!--
"Verse cards are rendered at build time because browser rendering blobbed the Devanagari shirorekha — the horizontal headline. node-canvas + Sharp kept it sharp."
This card also carries the दादी ते मां couplet: "Hindi is our grandmother, Dogri is our mother." Talk to it here (no separate closing quote slide).
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Roman search
tone: stop4
class: tone-stop4
---

<div class="search-slide">
  <div>
    <div class="eyebrow">Search</div>
    <div class="headline sm">Search in Roman spelling.</div>
    <ul class="feature-list">
      <li>Type <strong class="mono">duggar</strong> — find <span class="dogri" style="font-size: 20px;">डुग्गर ते डोगरी</span>.</li>
      <li>Roman search tokens find Devanagari text.</li>
      <li>Search runs in memory on the server.</li>
    </ul>
  </div>
  <div class="browser-frame search-shot">
    <div class="browser-bar"><i></i><i></i><i></i></div>
    <img src="/assets/crop-search-duggar.png" alt="Phaloni search results for duggаr">
  </div>
</div>

<!--
"Search in Latin: type 'duggar' and find डुग्गर ते डोगरी." (Live demo optional here.)
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: The loop closes
tone: stop4
class: tone-stop4
---

<div class="loop-slide">
  <div class="loop-left">
    <figure class="scan-frame" style="--rot: -2deg;">
      <img src="/assets/poem-shaer-paelo-pael-ge-pg1.jpg" alt="Original scan of शैह्‌र पैह्‌लो पैह्‌ल गे">
    </figure>
    <div class="loop-caption">The page I found.</div>
  </div>
  <div class="loop-arrow">→</div>
  <div class="loop-right">
    <div class="browser-frame">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="/assets/site-poem-shaer.png" alt="Live Phaloni poem page for शैह्‌र पैह्‌लो पैह्‌ल गे">
    </div>
    <div class="loop-caption">The same poem, live on Phaloni.</div>
  </div>
</div>

<!--
Six years of walls between the left and the right. Pause and let the room look.
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Phaloni today
tone: stop4
class: tone-stop4
---

<div class="today-slide">
  <div class="browser-frame today-shot">
    <div class="browser-bar"><i></i><i></i><i></i></div>
    <img src="/assets/phaloni-now.png" alt="Phaloni home page">
  </div>
  <div>
    <div class="eyebrow">Today</div>
    <div class="headline sm">Phaloni today</div>
    <div class="today-stats">
      <div class="today-stat"><b>58</b><span>poems live</span></div>
      <div class="today-stat"><b>10</b><span>books</span></div>
      <div class="today-stat"><b>4</b><span>collections</span></div>
    </div>
    <p class="today-note">Poems, collections, quotes and cards, writers, books. Many more are transcribed and waiting as drafts — hundreds, if not thousands, remain.</p>
  </div>
</div>

<!--
"By now I have added 58 poems to it. Many more are transcribed and waiting as drafts. Hundreds, if not thousands, remain."
Demo here if live: home → poem → collection → quote card. Keep it under ~75 seconds; fallback is the next slide.
-->

---
layout: default
section: Stop 4 — Make it live
slideTitle: Three rooms
tone: stop4
class: tone-stop4
---

<div class="screens-slide">
  <div class="eyebrow">If the demo misbehaves · three screens</div>
  <div class="screens-grid">
    <div class="screen-card">
      <div class="browser-frame"><img src="/assets/site-collection-satire.png" alt="Satire collection page"></div>
      <div class="screen-label"><b>Collections</b> — curated in frontmatter</div>
    </div>
    <div class="screen-card">
      <div class="browser-frame"><img src="/assets/site-quotes.png" alt="Quotes and quote cards page"></div>
      <div class="screen-label"><b>Quotes &amp; cards</b> — shareable verse</div>
    </div>
    <div class="screen-card">
      <div class="browser-frame"><img src="/assets/site-poetry-list.png" alt="Poetry list page"></div>
      <div class="screen-label"><b>Poetry list</b> — 58 poems from 10 books</div>
    </div>
  </div>
</div>

<!--
Safety net for the demo: collections, quote cards, and the poetry list.
-->

---
layout: none
section: Stop 5 — Make it last
slideTitle: Make it last
tone: stop5
---

<div class="full-slide divider tone-stop5">
  <div class="stop-no">5</div>
  <div class="accent-bar"></div>
  <div class="stop-label">Stop 5</div>
  <h1 class="stop-title">Make it last</h1>
  <p class="stop-sub">What comes next, and how to help.</p>
</div>

<!--
Shift from what exists to what's next.
-->

---
layout: default
section: Stop 5 — Make it last
slideTitle: What's next
tone: stop5
class: tone-stop5
---

<div class="cards-slide">
  <div class="eyebrow">Future scope</div>
  <div class="headline sm">What's next.</div>
  <div class="roadmap-grid">
    <div class="card">
      <div class="card-no">01</div>
      <div class="card-title">The big books</div>
      <div class="card-desc">Show huge content — the <strong>Dogri Mahabharata</strong> and Ramayana with multiple translations, poetic and prose — plus Vedanta and Upanishads.</div>
    </div>
    <div class="card">
      <div class="card-no">02</div>
      <div class="card-title">Vocabulary, inline</div>
      <div class="card-desc">Word-by-word meanings and a better dictionary, so readers can learn as they read.</div>
    </div>
    <div class="card">
      <div class="card-no">03</div>
      <div class="card-title">Learn by listening</div>
      <div class="card-desc">Hear how words sound and recite tiny stories. Dogri TTS is still a problem — <span class="mono">mms-tts-dgo</span> was poor; more models to try.</div>
    </div>
    <div class="card">
      <div class="card-no">04</div>
      <div class="card-title">Dictionary &amp; community</div>
      <div class="card-desc">A fuller dictionary; accounts, favourites, collections and user-created content.</div>
    </div>
  </div>
</div>

<!--
Roadmap in four breaths. Be honest that TTS so far is poor.
-->

---
layout: default
section: Stop 5 — Make it last
slideTitle: An invitation
tone: stop5
class: tone-stop5
---

<div class="invite-slide">
  <div>
    <div class="eyebrow">How you can help</div>
    <div class="invite-big">If you'd like to help</div>
  </div>
  <div>
    <div class="invite-list">
      <div class="invite-item"><span class="n">01</span><span>Review a poem's transcription in eScriptorium</span></div>
      <div class="invite-item"><span class="n">02</span><span>Test a keyboard layout on your laptop or phone</span></div>
      <div class="invite-item"><span class="n">03</span><span>Help with Dogri TTS, voice data, or Dogra fonts</span></div>
      <div class="invite-item"><span class="n">04</span><span>Bring more poems, proverbs, or a better dictionary</span></div>
    </div>
    <div class="invite-links">
      <span class="link-item"><img src="/assets/logos/github.svg" alt="">github.com/80avin</span>
      <span class="link-item">linkedin.com/in/80avin</span>
    </div>
  </div>
</div>

<!--
"This is a no-profit work I do because I liked reading it. If you'd like to help — review a poem, test the keyboard, or just read — come find me."
-->

---
layout: none
section: Close
slideTitle: Why visibility
tone: close
---

<div class="full-slide message-slide tone-close">
  <p class="message-muted">Dogri doesn't need only sloganeering.</p>
  <p class="message-big">It needs to be <span class="hl">visible</span>.</p>
  <p class="message-sub">So people can see for themselves why it is called <span class="dogri">Khand Mitthi boli</span>.</p>
</div>

<!--
Slow down. This is the claim. "Dogri doesn't need only sloganeering for its growth. It needs efforts that make it visible — so people can see for themselves why it is called Khand Mitthi boli."
-->

---
layout: none
section: Close
slideTitle: Thank you
tone: close
class: tone-close
---

<div class="full-slide end-slide tone-close">
  <div class="end-main">
    <div class="title-dogri" style="font-size: 62px; margin-bottom: 18px;">फलोनी</div>
    <div class="end-thanks">Thank you.</div>
    <div class="end-sub">Let's make Dogri visible.</div>
  </div>
  <div class="end-links">
    <span class="link-item"><img src="/assets/logos/github.svg" alt="">github.com/80avin</span>
    <span class="link-item">linkedin.com/in/80avin</span>
    <span class="end-name"><img src="/assets/avinash-photo.jpg" class="end-photo" alt="">Avinash Thakur · AMD, AOCL</span>
  </div>
</div>

<!--
Open for questions. Contact links are on screen.
-->
