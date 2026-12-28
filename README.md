# Clay Jenkins & Associates: homepage redesign

This is a hiring exercise. It is not the firm's official website, and the contact form sends nothing. The firm's real site is [clayjenkins.com](https://www.clayjenkins.com/).

- Live site: https://clay-jenkins-redesign.netlify.app
- Instructions the agent worked from: [CLAUDE.md](CLAUDE.md)
- What was checked, and what is still missing: [DONE-REPORT.md](DONE-REPORT.md)
- The full session transcript: [session.txt](session.txt)

The shader and carousel effects are adapted from [OriginKit](https://www.originkit.dev) for this one site. They are not redistributed as a template or library.

## Run it

Needs Node 22 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
```

Screenshots: `pnpm build`, then `node scripts/shots.mjs hero` (or `full`). They are saved to `proof/`.
