# Clay Jenkins & Associates: homepage redesign

One page, one live link. This file holds the standing rules. The build task is in `PROMPT.md`, the verified copy is in `CONTENT.md`.

## The firm and the visitor

Clay Jenkins & Associates is a personal injury firm in Waxahachie, Texas, founded in 1948.

The visitor was just hurt, or is family. They came from Google, on a phone, often days after a crash. They are stressed and comparing a few firms. They want three answers fast:

1. Can this firm help with what happened to me?
2. Can I trust them?
3. How do I reach them right now?

**The page has one job: get that person to call or send the form.** Every section either answers one of those questions or gets cut.

## Hard rules

- Use the firm's own content: words, case results, reviews, team photos, logo. Cutting, reordering, shortening and rewriting headings is allowed.
- Never invent a result, review, award, number, name or job title. If a layout needs a fact that is not in `CONTENT.md`, remove that part of the layout.
- Reviews are verbatim. To shorten one, drop whole sentences. Never change a word that stays.
- Never animate a money figure by counting up. Mid-count it shows a false amount.
- Only real photos of the firm's people, taken from its site. No AI people. No stock photos of people. Statues, books and gavels are fine.
- The logo stays exactly as it is: no redrawing, no recolouring, no effects on top of it.
- Brand is black and gold. No component keeps its default colours.
- This is a hiring exercise. Keep `noindex, nofollow`. The form never sends data anywhere.

## Design direction

Justice coming out of the dark: near-black, one source of gold light, one statue, large serif type, a lot of air. Slow movement with weight.

- **Colour:** `--ink #0A0A0A` page, `--ink-2 #131313` surfaces, `--gold #ECAC0A` (the logo's gold), `--gold-deep #6B4A05` shader shadows, `--bone #F4EFE6` headings and text, `--mute #A89F90` secondary text, `--line rgb(244 239 230 / .14)`. Gold is rare: buttons, focus, one accent per screen. Headings are bone.
- **Type:** Bodoni Moda Variable 500 for headings, with `font-optical-sizing: none; font-variation-settings: "opsz" 30` so the hairlines survive over images. Instrument Sans Variable for everything else, 16px minimum, 65 characters per line at most. One type scale, defined once as tokens.
- **Spacing:** one scale (4, 8, 12, 20, 32, 52, 84, 136). One content grid. Section edges line up with each other.
- **Shape:** 2px corners, 1px lines, no soft shadows, no glass cards.
- **Motion:** entrances 0.6 to 0.9s `power3.out`, interface 150 to 250ms. Animate `transform` and `opacity`. One moving thing per screen.

### No default AI design

Do not ship the page Claude builds when nobody directs it. Before each section, name the obvious layout in one line, then choose one that fits this firm. If any of these appear, fix them before showing me.

**Layout**
- Three equal cards with an icon each, or a bento grid
- A small uppercase label above every heading
- Heading, subheading and two buttons, all centred, in section after section
- The same layout, padding or alignment in every section
- A row of big statistics, or a "How it works" with numbered circles
- An FAQ accordion or closing banner that nobody asked for

**Surface**
- Purple or blue gradients, gradient text, blurred colour blobs
- Glass panels, soft shadows, 16px rounded corners, pills and badges
- Cards with a coloured line on the left
- Glows or gold on everything
- Untouched shadcn styling: every component gets our tokens

**Type and icons**
- Inter, Geist, Roboto, Playfair Display or Space Grotesk
- One word of a heading in italics or in gold
- Lucide icons as decoration, emoji

**Motion**
- Fade-up on every element, cards that lift on hover, endless marquees, bouncing scroll arrows

**The swap test:** cover the logo. If the section would work for any other law firm, it is not finished. Use what only this firm has: its team photo, 1948, Waxahachie, its own results and its clients' words.

## Writing

Load the `no-ai-slop` skill before writing or editing any text for the page, and again for the final copy check. It is in `.claude/skills/no-ai-slop/`. If it does not load, tell me.

- It applies to text **you** write: headings, buttons, form messages, alt text, the page title and description, and the report.
- It never applies to reviews, case results, names, awards or the clients' portion note. Those stay as they are in `CONTENT.md`.
- Write as a calm person would speak to someone who was just hurt. Short, plain, specific.
- No em dashes. No "Your trusted partner", "We're here for you", "Experience the difference", "Justice you deserve", or "not just X, but Y".

## Phone first

Design each section at 390px first, then give desktop its own composition. Never shrink the desktop layout.

- The phone's first screen, including at 390x664 with browser bars, shows: who the firm helps, where, why trust it, a call button and a form button.
- Touch targets are 44px or more. Form inputs are 16px or more. No sideways scroll at 360px.

## Technical rules

- Next.js App Router, TypeScript, Tailwind v4, GSAP with ScrollTrigger, Lenis, `motion` v12. Use pnpm. Never install `framer-motion`.
- At most one WebGL canvas drawing at a time. Lazy-load each one, pause it off screen, release it on unmount. Cap DPR at 1.5 on desktop and 1 on phones. Each has a CSS fallback.
- `prefers-reduced-motion`: no Lenis, no parallax, still shaders, all content visible.
- One `<h1>`, semantic HTML, visible gold focus ring, AA contrast over photos and shaders too.
- Page content is in the HTML before JavaScript runs.
- Targets: mobile LCP under 2.5s, CLS under 0.05, Lighthouse accessibility 95 or more.

## How to work with me

- Speak English in this session: other people will read the transcript.
- Build in the order given in `PROMPT.md`. Show me screenshots at each checkpoint and wait for my feedback.
- Look at your own screenshots before showing them. Start with what is wrong with them.
- Change only what I ask for. Do not rewrite approved files.
- If you are missing a file or a fact, say so. Do not work around it silently.

## What done means

A line in the report is ✅ only if it was checked **on the live link**, and the line says how. Anything else is ❌ with what is missing. An honest ❌ beats a ✅ that is not true.

- Checked at 1440px and 390px with screenshots you have looked at
- Every button and link clicked, on desktop and on phone
- Every figure, review and award compared against `CONTENT.md`
- No console errors, and `pnpm build` passes
- Checks only I can do, such as my own phone, stay ❌ until I confirm them
