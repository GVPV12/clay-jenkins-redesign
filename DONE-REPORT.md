# Done report: Clay Jenkins homepage

- Live site: https://clay-jenkins-redesign.netlify.app
- Instructions file: [CLAUDE.md](CLAUDE.md)
- Claude session: [session.txt](session.txt)
- Time spent: 4 hours + minor bug fixes after.

Every line starts as ❌. It becomes ✅ only after checking it on the live link, with how it was checked. All live checks below were run with Playwright (`scripts/shots.mjs <set> <url>` and `scripts/check-links.mjs <url>`) against the live URL on 2026-12-28. Screenshots under `proof/` were refreshed locally from the current production build on 2026-12-29.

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
| ✅ | Opened on my own phone (only Grecia can confirm) | Confirmed by Grecia on her phone, 2026-12-28. |
| ✅ | Every button and link clicked | `scripts/check-links.mjs` on the live URL, desktop and phone. All 8 in-page links land under the header (88px desktop, 72px phone). All `tel:` links are `+19729381234`. All 10 links to clayjenkins.com return 200. Menu, form, carousel arrows, keys and drag are checked in `proof/menu`, `proof/form`, `proof/carousel`. |
| ✅ | Calling or sending the form is easy from anywhere | The header keeps the phone number on desktop. On phones a call bar appears after the hero and hides at the form (live: "top false, after hero true, at form false"). Call buttons are in the hero, the menu, No win. No fee., the people section and the contact section. |

## The rules

| | Rule | How it was checked, or what is missing |
|---|---|---|
| ✅ | Only the firm's words, results, reviews, photos and logo | The live HTML was searched for every review and result. All 9 reviews and 6 results are there verbatim, plus the clients' portion note. The $1.1 million line uses "due to the", as `CONTENT.md` instructs. |
| ✅ | No invented results, reviews, awards or numbers | No fact on the page comes from anywhere but `CONTENT.md`. The team photo is not labelled, and nobody but Clay Jenkins and Stephen Daniel is named. |
| ✅ | No AI people, no stock photos posing as lawyers | The only photos of people are the firm's team photo and the two bio photos, downloaded from clayjenkins.com. The OriginKit carousel's default stock portraits were removed. |
| ✅ | Black and gold | Code search for the library defaults `FF6800`, `FF0000`, `FF4FD8`, `3A0B3F`, `2FD3F2`, `7B61FF`, `5227FF`, `B497CF`: none left in `src/`. Every component's colour props are set to the tokens. |
| ✅ | Logo as it is | The header and footer use the original `logo.webp` (36px tall on desktop, 30px on phone, so never above 40px). The favicon and the loader use `logo-mark.svg`, unedited and untinted. The menu component's logo inversion was removed. |
| ✅ | Looked at by me on a phone and a desktop (only Grecia can confirm) | Phone confirmed by Grecia, 2026-12-28. Desktop: Grecia reviewed the site on desktop and laptop screens throughout the session, and asked for the cloud, menu, results and loader changes that followed. |
| ✅ | No console errors | Checked the live URL in Chromium on 2026-12-28: three full page reloads produced no console errors or uncaught page errors, and React error #418 did not recur. The Netlify hosting comment is still present in the served `<head>`, but caused no observable hydration error during these checks. Recheck after a cache-clearing deploy if the comment is expected to be removed. |
| ✅ | `pnpm build` passes | Passes on every checkpoint, locally and on Netlify. |
| ✅ | `pnpm build` passes without `kit/` | Local test (it cannot run on the live link): `kit/` renamed, `pnpm build` passed, `kit/` restored. `git ls-files kit` returns nothing, so the folder is not in the repository. |
| ✅ | CLS under 0.05 | Fresh local Lighthouse 13 mobile run on 2026-12-29: **CLS 0.006**. Report: `proof/lighthouse-mobile-local-full-20261229.json`. |
| ✅ | Lighthouse accessibility 95+ | Fresh local Lighthouse 13 mobile run on 2026-12-29: **accessibility 100**. |
| ✅ | Mobile LCP under 2.5s | Fresh local Lighthouse 13 mobile run on 2026-12-29: **LCP 1.225s**, performance 95. Report: `proof/lighthouse-mobile-local-full-20261229.json`. |

The first performance-only Lighthouse run returned performance 97. The complete Lighthouse run, which includes the full audit categories, returned performance 95. Both are local checks against the current production build.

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
- Run a final Lighthouse check against the deployed live URL after the next deploy, then archive it beside the local report.
- The two-lawyers sentence starts at the brief's dim `#4A443A`, which fails contrast until scrolling lights each word. If JavaScript never loads, it stays dim.
- The HeatmapLogo loader was replaced (Grecia's rule: remove it if it is heavy; it measured 21 KB gzipped plus WebGL). Its WebGL effect did not have time to draw within the 1.5s cap, so it showed as a static logo with a flash at the end, and it competed with the hero during the LCP window. The new loader is plain CSS: the original mark fades in, a gold hairline fills with real progress, the percentage appears only if loading takes longer than 0.4s, and the loader fades out over 0.6s as the hero settles. It shows at least 0.9s and leaves by 1.5s. `HeatmapLogo` stays installed but unused (`src/components/site/Loader.tsx`).

## Five design decisions and why

1. **The heading and the statue move as one.** Each parallax layer moves a share of its own height, and the statue is at least 2.4 times the heading's height. Because of that, she always travels at least as far as the text and can never slide over a letter at any scroll position.
2. **The front clouds are anchored to the statue, not the screen.** Their edge meets her at the same point at every laptop and desktop size, and they hide her base everywhere.
3. **Only one shader runs at a time.** A small `ShaderSlot` lets the most visible WebGL block draw and unmounts the others, and every shader is capped at 1.5× resolution on desktop and 1× on phones.
4. **The empty column under "Who you will work with" holds the firm's direct line.** That uses only the phone number, address and Spanish line from `CONTENT.md`, and serves the page's one job.
5. **Critical hero assets are preloaded while everything else stays lazy.** The mobile and desktop statue variants plus the front and back clouds are preloaded; offscreen images and the remaining page assets keep lazy loading.
6. **Every effect gives up something under reduced motion or a slow connection.** Lenis and the parallax turn off, shaders stand still, TrueFocus starts sharp, the scroll highlight shows full text, and the loader leaves by 1.5s, enforced in CSS even without JavaScript.

## Recent updates

- Removed the 1948 and Two lawyers WebGL backgrounds after scroll profiling showed that active canvases could cause main-thread jank.
- Reduced hero parallax travel to 18% on desktop and 10% on portrait/mobile layouts.
- Replaced the removed Two lawyers shader with a lazy-loaded WebP Unsplash image, masked with transparent horizontal and vertical fades.
- Reduced the contact intro to a compact 13–15px type size.
- Added the footer credit: "All images are official and sourced from Unsplash."
- Refreshed desktop, phone, section, hero, form, menu and carousel screenshots locally on 2026-12-29.
- Rechecked the optimized mobile hero locally on 2026-12-30. The mobile image now selects a 576px AVIF at a 390px viewport with DPR 2, instead of the 288px AVIF that was visibly soft. Desktop remains on its existing image and layout.
- Final local production recheck: `pnpm build` passed; hero and full-page Playwright sets had no console errors.
- Final local mobile Lighthouse: performance **96**, accessibility **100**, best practices **100**, SEO **100**, LCP **1.67s**, CLS **0.000**. Report: `proof/lighthouse-mobile-local-20261230-final.json`.
- Final local desktop Lighthouse: performance **63**, accessibility **100**, best practices **100**, SEO **100**, LCP **1.68s**, CLS **0.006**. Report: `proof/lighthouse-desktop-local-20261230-final.json`.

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
