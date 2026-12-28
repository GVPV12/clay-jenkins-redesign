# Done report: Clay Jenkins homepage

- Live site: https://clay-jenkins-redesign.netlify.app
- Instructions file: [CLAUDE.md](CLAUDE.md)
- Claude session: [session.txt](session.txt)
- Time spent: not tracked to the minute in this session; Grecia to fill in.

Every line starts as ❌. It becomes ✅ only after checking it on the live link, with how it was checked. All live checks below were run with Playwright (`scripts/shots.mjs <set> <url>` and `scripts/check-links.mjs <url>`) against the live URL on 2026-12-28. The screenshots in `proof/` are from that run.

## What the brief asks

| | Ask | How it was checked, or what is missing |
|---|---|---|
| ✅ | Agent instructions written first: brand, visitor, rules, what done means | `CLAUDE.md`, `PROMPT.md` and `CONTENT.md` were written before the build and are at the repository root. |
| ✅ | Homepage rebuilt from the live site's content | Every text, figure, review, photo, seal and link comes from `src/content/site.ts`, which mirrors `CONTENT.md`. `CONTENT.md` was compared with clayjenkins.com at the start. The one difference ("Call available 24/7" is not on the site) was replaced with the site's wording, "Call 24/7 for a free consultation". |
| ✅ | Hosted, opens on desktop and phone | Loaded on the live URL at 1440×900, 1280×720, 1280×800, 1366×768, 1536×864, 390×844, 390×664 and 360×800 (`proof/full`, `proof/hero`, `proof/laptop`). |
| ✅ | Looks designed for this firm, not an AI default | Checked section by section against "No default AI design" (see below), on the live screenshots. |
| ✅ | First screen, desktop: who, where, why trust, how to reach | `proof/hero/desktop-hero-0.png`: heading, "Personal injury lawyers in Waxahachie, Ellis County", "4.6 from 54 Google reviews", "No win. No fee.", Call and Free consultation. |
| ✅ | First screen, phone: who, where, why trust, how to reach | `proof/full/phone-390x664-first.png` and `phone-360x800-first.png`: the same five things, with both buttons inside the first screen at 390×664. |
| ✅ | Phone layout designed for the phone | The phone hero stacks heading, who, statue, trust and two full-width buttons. Every section has its own phone layout (`proof/full/phone-390.png`). Touch targets are 44px or more and inputs are 17px. |
| ✅ | Screenshots at 1440px and 390px of the live link | `proof/full/desktop-1440.png`, `proof/full/phone-390.png`. I looked at each one. |
| ❌ | Opened on my own phone (only Grecia can confirm) | Not something I can do. |
| ✅ | Every button and link clicked | `scripts/check-links.mjs` on the live URL, desktop and phone. All 8 in-page links land under the header (88px desktop, 72px phone). All `tel:` links are `+19729381234`. All 10 links to clayjenkins.com return 200. Menu, form, carousel arrows, keys and drag are checked in `proof/menu`, `proof/form`, `proof/carousel`. |
| ✅ | Calling or sending the form is easy from anywhere | The header keeps the phone number on desktop. On phones a call bar appears after the hero and hides at the form (live: "top false, after hero true, at form false"). Call buttons are in the hero, the menu, No win. No fee., the people section and the contact section. |

## The rules

| | Rule | How it was checked, or what is missing |
|---|---|---|
| ✅ | Only the firm's words, results, reviews, photos and logo | The live HTML was searched for every review and result. All 9 reviews and 6 results are there verbatim, plus the clients' portion note. The $1.1 million line uses "due to the", as `CONTENT.md` instructs. |
| ✅ | No invented results, reviews, awards or numbers | No fact on the page comes from anywhere but `CONTENT.md`. The team photo is not labelled, and nobody but Clay Jenkins and Stephen Daniel is named. |
| ✅ | No AI people, no stock photos posing as lawyers | The only photos of people are the firm's team photo and the two bio photos, downloaded from clayjenkins.com. The OriginKit carousel's default stock portraits were removed. |
| ✅ | Black and gold | Code search for the library defaults `FF6800`, `FF0000`, `FF4FD8`, `3A0B3F`, `2FD3F2`, `7B61FF`, `5227FF`, `B497CF`: none left in `src/`. Every component's colour props are set to the tokens. |
| ✅ | Logo as it is | The header and footer use the original `logo.webp` (36px tall on desktop, 30px on phone, so never above 40px). The favicon is `logo-mark.svg`, unedited. The menu component's logo inversion was removed. **One exception, Grecia's decision (2026-12-28):** in the loader only, the HeatmapLogo shows its full effect, the mark itself heated in the gold ramp, instead of a halo behind the untouched mark. The original mark sits underneath as a fallback until the shader is ready. At Grecia's request the heat ramp stays in the logo's golds (`#B47F08`, `#ECAC0A`, `#ECAC0A`, `#F4BF3A`, `#FFD667`) instead of the brief's `#2A1C02`…`#FFD667`, with glow 0.3 instead of 0.8. Chosen from six variants rendered side by side (`proof/loader/halo-variants.png`, variant F) as the one where the mark reads most clearly. `CLAUDE.md` was left unchanged on purpose. |
| ❌ | Looked at by me on a phone and a desktop (only Grecia can confirm) | Only Grecia can confirm. |
| ❌ | No console errors | Locally (`next start` and `next dev`) there are none. On the live site every page load logs React error #418 (hydration mismatch). Cause, found by diffing the served HTML against a local build: Netlify injects an HTML comment ("This site is hosted on Netlify…") into `<head>`. Grecia turned the notice off in Netlify, but on 2026-12-28 the newest deploy still served the comment. A "Clear cache and deploy" may be needed. The page still works, because React rebuilds the affected part, but the loader restarts once when that happens. |
| ✅ | `pnpm build` passes | Passes on every checkpoint, locally and on Netlify. |
| ✅ | `pnpm build` passes without `kit/` | Local test (it cannot run on the live link): `kit/` renamed, `pnpm build` passed, `kit/` restored. `git ls-files kit` returns nothing, so the folder is not in the repository. |
| ✅ | CLS under 0.05 | Lighthouse 12, mobile profile, on the live URL, two runs on 2026-12-28: **CLS 0.000**, then **0.006**. Report: `proof/lighthouse-mobile.json`. |
| ✅ | Lighthouse accessibility 95+ | Both runs: **accessibility 100**. The first run flagged `label-content-name-mismatch` (carousel buttons showed "CK" but were named "Review by Carol Ketchersid"). The name now starts with the initials, and the second run has no failing accessibility audits. |
| ❌ | Mobile LCP under 2.5s | First run: **4.84s**. The LCP element was the back clouds image, lazy and fetched at 3,840px on a phone. After loading it eagerly at about a quarter of the pixels, the second run: **3.66s**. After confining the back clouds on phones to the lower band of the hero, where they now fade in (Grecia's decision), the third run: **3.29s** (performance 56). Breakdown: 0.99s time to first byte (Netlify), 0.01s load delay, 0.83s download, 0.90s render delay. Still over 2.5s. Since then the statue ships at quality 60 instead of 80, not yet re-measured. The rest is on the host side: Netlify's first byte, and the Netlify-injected comment, which makes React repaint the hero on load. |

## No default AI design, checked against the live screenshots

- Three equal cards with icons, bento grids: none. Practice areas is a ruled Bodoni list, results a ruled table.
- Small uppercase label above every heading: none.
- Centred heading, subheading and two buttons in section after section: only the testimonials and the results are centred. The other sections are left-aligned or split.
- The same layout in every section: each section has its own composition and spacing.
- A row of big statistics, numbered "How it works": none. Results show one large figure and a list.
- FAQ accordion or closing banner: none.
- Purple or blue gradients, gradient text, colour blobs: none.
- Glass panels, soft shadows, 16px corners, pills: none. Corners are 2px. The menu's glass blur was removed.
- Cards with a coloured left line: none.
- Glows or gold on everything: gold is on buttons, focus rings, the active initial and the shader light, about one accent per screen.
- Untouched shadcn styling: shadcn variables are mapped to the tokens. The shadcn Button is not used.
- Inter, Geist, Roboto, Playfair, Space Grotesk: none. Bodoni Moda and Instrument Sans only. The Geist font the template added was removed.
- One word of a heading in italics or gold: none.
- Lucide icons as decoration, emoji: none. The star before the rating is a text glyph, as in the reference.
- Fade-up on every element, lifting cards, endless marquees, bouncing arrows: none.

## Not finished, and what I would do next

- Clear the Netlify-injected comment (redeploy with cache cleared) and re-check the console on the live link.
- Run the `kit/` rename build test, and Lighthouse on a mobile profile for LCP, CLS and accessibility.
- The two-lawyers sentence starts at the brief's dim `#4A443A`, which fails contrast until scrolling lights each word. If JavaScript never loads, it stays dim.
- The loader now stays at least 1s and leaves by 1.5s, counted from when it appears (Grecia asked for a minimum so it can be seen; the brief's 1.5s cap is kept). While Netlify still injects its comment, React rebuilds the page once and the loader can restart.
- OriginKit sources are in the public repository. Grecia decided that their terms allow a modified, integrated implementation. I could not find their licence page to confirm it.

## Five design decisions and why

1. **The heading and the statue move as one.** Each parallax layer moves a share of its own height, and the statue is at least 2.4 times the heading's height. Because of that, she always travels at least as far as the text and can never slide over a letter at any scroll position.
2. **The front clouds are anchored to the statue, not the screen.** Their edge meets her at the same point at every laptop and desktop size, and they hide her base everywhere.
3. **Only one shader runs at a time.** A small `ShaderSlot` lets the most visible WebGL block draw and unmounts the others, and every shader is capped at 1.5× resolution on desktop and 1× on phones.
4. **The empty column under "Who you will work with" holds the firm's direct line.** That uses only the phone number, address and Spanish line from `CONTENT.md`, and serves the page's one job.
5. **Every effect gives up something under reduced motion or a slow connection.** Lenis and the parallax turn off, shaders stand still, TrueFocus starts sharp, the scroll highlight shows full text, and the loader leaves by 1.5s, enforced in CSS even without JavaScript.

## Screenshots

Desktop, 1440px

![Homepage on desktop, 1440px](proof/full/desktop-1440.png)

Phone, 390px

![Homepage on a phone, 390px](proof/full/phone-390.png)

First screen on a short phone, 390×664

![First screen at 390x664](proof/full/phone-390x664-first.png)

First screen at 360×800

![First screen at 360x800](proof/full/phone-360x800-first.png)

Menu open, phone

![Menu open on a phone](proof/menu/phone-menu-open.png)

Form error, phone

![Form with errors on a phone](proof/form/phone-form-error.png)

Form success, desktop

![Form success on desktop](proof/form/desktop-contact-success.png)

Reduced motion, phone

![Full page with reduced motion on a phone](proof/full/phone-390-reduced-motion.png)
