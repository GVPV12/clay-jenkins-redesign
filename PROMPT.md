# Build task

Read `CLAUDE.md`, then `CONTENT.md`, then look at every image in `kit/refs/`. Then open https://www.clayjenkins.com/ and confirm that `CONTENT.md` still matches it. If anything differs, the site wins, and you tell me.

Load the `no-ai-slop` skill now and confirm that it loaded. It covers all the text you write, never the reviews or case results.

Before you write code, reply with: the page order, what the phone's first screen contains, the biggest risk you see, and any missing files. Keep it under 200 words. Wait for my OK.

## References in `kit/refs/`

| File | What to take from it |
|---|---|
| `hero-target-desktop.png`, `hero-target-phone.png`, `hero-target-phone-short.png` | The hero. Match it or beat it. |
| `ref-2-layout.jpg` | Composition: huge centred heading, statue in the middle, small text at the sides. Ours is on black. |
| `ref-1-gold-on-black.jpg` | Colour treatment |
| `ref-3-type-over-statue.png` | How the serif and the statue relate |
| `video-style-frame.jpg` | Section mood: dark, ribbons of light, one idea per section, one giant figure, hairline borders. Not its green or purple. |

## Time budget

The brief says about 2 hours, stop at 3. Work in this order, so that whenever we stop, what exists is finished.

| Checkpoint | Time | Contents |
|---|---|---|
| A | 0:00 to 0:45 | Tokens, header, hero and the full first screen, on phone and desktop. Deploy it. |
| B | 0:45 to 1:20 | Every section with real content, no animation. It must already look designed. |
| C | 1:20 to 2:00 | Menu, contact background, testimonial carousel, loader |
| D | 2:00 to 2:30 | The other effects, in this order: scroll highlight, Ribbon Glow, Hourglass, True Focus, Blur Text |
| E | last 30 min | Checks on the live link, fixes, report |

If C runs late, skip D. Never take time from E. Anything skipped goes in the report as ❌.

## Setup

```bash
pnpm create next-app@latest clay-jenkins-redesign --ts --tailwind --app --eslint --src-dir --import-alias "@/*"
cd clay-jenkins-redesign
pnpm add gsap lenis motion @fontsource-variable/bodoni-moda @fontsource-variable/instrument-sans
pnpm add -D playwright && pnpm exec playwright install chromium
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add @componentry/heatmap-logo
pnpm dlx shadcn@latest add @react-bits/StaggeredMenu-TS-TW
pnpm dlx shadcn@latest add @react-bits/BlurText-TS-TW
pnpm dlx shadcn@latest add @react-bits/TrueFocus-TS-TW
```

I may have run this already. Check first.

### Repository

The whole test is sent as links from a public GitHub repository, so set it up before the first commit.

- Add `kit/` to `.gitignore` before the first commit. Make sure nothing in the site imports from `kit/`: copy what it needs into `src/` and `public/`. Then confirm that `pnpm build` passes without that folder, by renaming it for the build and restoring it after.
- Also ignore `.env*`, `node_modules`, `.next` and `.netlify`. Run `git status` and show me the file list before the first commit.
- Keep these at the root, so each has a direct link: `CLAUDE.md`, `PROMPT.md`, `CONTENT.md`, `DONE-REPORT.md`, `README.md`. Screenshots go in `proof/`.
- `README.md` is short: this is a hiring exercise and not the firm's official site, the live link, links to `CLAUDE.md`, `DONE-REPORT.md` and `session.txt`, and how to run it.
- Commit at every checkpoint with a clear message. Ask me before creating the repository, pushing or deploying for the first time.

The OriginKit components are in `kit/originkit/`: `ribbon-glow`, `glowing-hourglass-shaped`, `button-carousel`, `predictive-arc-04`, `scroll-text-highlight`. Read each file before using it: prop names below come from the docs, and the file wins. Remove any Framer-only code. If one is missing, tell me instead of imitating it.

## The page

Order follows the visitor's three questions.

### 1. Header and menu

- The firm's full original logo, from `/wp-content/themes/jenkins-rebuild/assets/app/img/logo.webp`. It is only 290x59, so never show it taller than 40px.
- Right side: the phone number as a `tel:` link (desktop), then the menu button. Transparent over the hero, `--ink` after scrolling.
- Menu panel: `StaggeredMenu` with `colors={["#6B4A05","#ECAC0A"]}`, `accentColor="#ECAC0A"`, `displaySocials={false}`, panel `--ink-2`.
- Replace its built-in button, which shows the word "Menu" and a plus sign. Ours is two 2px lines in a 32px box, no word, like https://codepen.io/gabrielcojea/pen/qBOPXOW. On hover each line slides out to the right while a new one enters from the left, slightly staggered. When open they turn into an X.
- A real `<button>` with `aria-label` and `aria-expanded`. Escape closes it, focus stays inside while open and returns to the button. Page scroll locks.
- Links: Practice Areas, Results, Our Lawyers, Testimonials, Contact. The call button is repeated at the bottom of the panel.

### 2. Hero, with parallax

Layered scroll parallax as in https://codepen.io/osmosupply/pen/NWQevrB: ScrollTrigger with `scrub`, moving `yPercent`. No pinning.

| Layer, back to front | Asset | Final yPercent |
|---|---|---|
| Glow | `radial-gradient(60% 55% at 50% 48%, #3A2708 0, #150F06 45%, #0A0A0A 75%)` | 0 |
| Back clouds, 55% opacity | `kit/assets/hero/clouds-back.webp` | 45 |
| Heading `<h1>` | live text | 60 |
| Lady Justice | `kit/assets/hero/lady-justice-gold.webp` | 25 |
| Front clouds | `kit/assets/hero/clouds-front.webp` | -10 |
| Fade to `--ink` | gradient | 0 |

**What the first screen says, on both sizes:**

- Heading: "Fighting for you since 1948"
- Who and where: "Personal injury lawyers in Waxahachie, Ellis County"
- Trust: "4.6 from 54 Google reviews" and "No win. No fee."
- Reach: gold button "Call (972) 938-1234" (`tel:+19729381234`), outlined button "Free consultation" (`#contact`)

**Desktop:** "Fighting for you" on line one. On line two, "since" and "1948" sit about 27vw apart with the statue in the gap. Who and trust go bottom left, actions bottom right.

**Phone:** heading on two lines ("Fighting for / you since 1948"), then who and where, statue, trust, then both buttons full width. Size with `svh`. Halve the parallax travel. It must also work at 390x664.

**Never:** the statue over a letter or digit at any visible scroll position; the statue's base showing above the front clouds; a layer edge or gap appearing while scrolling. Give the layers spare height. What gets uncovered is black or glow.

Preload the statue with high priority.

### 3. Trust strip

The four real award seals from the site, untouched, at the same visual height. No marquee.

### 4. Practice areas: "can you help with what happened to me?"

- The eight areas as a large Bodoni list, each row linking to its current page. On hover or focus the row turns gold and the others dim. Phone rows are 56px or taller.
- Background: `kit/assets/sections/bg-library.webp` under at least 75% `--ink`, faded at top and bottom.

### 5. Results: "can I trust you?"

- `$9.5 million` almost full width, with "Verdict" and its description. One hero figure.
- The other five as a ruled list: figure, type, description. No cards.
- The note about the clients' portion sits here at normal text size.

### 6. The people

- The real team photo, large. It is the current hero image, so it keeps the page recognisably theirs. Crop nobody out and put no text over faces.
- Clay Jenkins and Stephen Daniel with their real photos and bio links. Do not name or label the others.
- The two-lawyers sentence from `CONTENT.md`, large, with `scroll-text-highlight` (scrubbed, by word, dim `#4A443A` to `--bone`) over `ribbon-glow`: `background="#0A0A0A"`, `color1="#ECAC0A"`, `color2="#6B4A05"`, `speed` 20, `hover` 30, 45% opacity, masked dark behind the text.
- "1948" with the founding sentence over `glowing-hourglass-shaped`: `background="#0A0A0A"`, `baseColor="#ECAC0A"`, `accentColor="#6B4A05"`, `fringe` 20, `density` 120, `speed` 20, `hover` 30. No red, no rainbow edges.

### 7. No win. No fee.

- Background: `kit/assets/sections/bg-gavel-dark-text-right.webp`. Gavel left, text on the dark right half. Blend its `#131313` into `--ink`. On phones, image above and text below.
- Heading: `TrueFocus` with `sentence="No win.|No fee."`, `separator="|"`, `borderColor="#ECAC0A"`, light blur. Two cycles, then both phrases stay sharp.
- The eight benefits as plain text in two columns, no icons. End with the call and form buttons.

### 8. Testimonials

- `button-carousel`, adapted. Remove the image: the review goes there in large Bodoni, the name below. The round buttons hold initials. The active one is gold with black text.
- Behind it, a giant Bodoni opening quotation mark, 40 to 50vw, 1px gold outline at 25%, cut by the edge. It shifts a few pixels when the review changes.
- Reserve the height of the longest review. Arrow keys and swipe work, `aria-live="polite"`, no autoplay.

### 9. Contact and footer: the last section

- Background: `predictive-arc-04` with `background="#0A0A0A"`, `baseColor="#2A1C02"`, `accentColor="#ECAC0A"`, `highlight="#FFF3D1"`, `speed` 30. The arches crown the section and the form sits in the dark below them.
- Title and intro from `CONTENT.md`. Fields: Name, Email, Phone Number, How can we help you? Visible labels, 1px bottom line that turns gold on focus, correct `autocomplete` and `inputmode`.
- "Send" button: gold, black text, full width on phones. A light passes across it on hover, `scale(.98)` when pressed.
- States: idle, sending, success, error beside each field. Success says: "This is a design demo, so nothing was sent. To reach the firm, call (972) 938-1234."
- Beside it: the phone number large, "Call available 24/7", the address, "We can provide services in Spanish if needed."
- A small footer in the same section: original logo, links, copyright line.

### Always reachable

On phones, a slim bottom bar with "Call" and "Free consultation" appears after the hero and hides at the form. On desktop, the header keeps the phone number. No pop-ups.

### Loader

- `kit/assets/logo/logo-mark.svg` centred in its exact colour, never tinted. Do not edit its paths.
- `HeatmapLogo` goes **behind** it as a halo only: `glow={0.8}`, `background="transparent"`, `colors={["#2A1C02","#6B4A05","#B47F08","#ECAC0A","#FFD667"]}`. The logo on top stays as it is.
- Percentage below in Bodoni, tabular figures, driven by real loading of the hero fonts and images.
- **Hard cap: 1.5s in total**, even if something has not loaded. A hurt person on a phone should not wait for an animation. Once per session. The hero is already in the HTML behind it.

`BlurText` only on the Practice areas and Contact headings.

## Final check, on the live link

1. Playwright screenshots of the full page at 1440x900 and 390x844, plus the first screen at 390x664 and 360x800. Look at each one.
2. Hero at 0, 25, 50, 75 and 100% of its scroll, on both sizes.
3. Open menu, form error, form success, reduced motion.
4. Click every button and link. List each one with its result.
5. Compare every figure, review and seal against `CONTENT.md`.
6. Search the code for leftover default colours: `FF6800`, `FF0000`, `FF4FD8`, `3A0B3F`, `2FD3F2`, `7B61FF`, `5227FF`, `B497CF`.
7. Go through "No default AI design" in `CLAUDE.md` line by line against the screenshots. List what you found and fix it.
8. Run `no-ai-slop` over all the text you wrote, then confirm that the reviews and case results did not change.
9. Fill in `DONE-REPORT.md` truthfully. Save the screenshots in `proof/` (`desktop-1440.png`, `phone-390.png`, and the rest) and embed them in the report so they show on GitHub.
10. Search the repository for keys, tokens and personal data. Confirm that `kit/` is not in it, with `git ls-files kit`, which must return nothing.
11. Commit and push. Then tell me to run `/export session.txt`, read it, and push it. You cannot do that step for me.
12. Give me the four links, ready to paste into an email: live site, `CLAUDE.md`, `session.txt`, `DONE-REPORT.md`.
