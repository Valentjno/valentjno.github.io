# Valentino Merlino — portfolio (Astro)

Personal portfolio for Valentino Merlino, **AI Safety Engineer & Researcher**.
Astro + TypeScript, bilingual EN/IT, static GitHub Pages output.

This file supersedes the previous hand-written-HTML guidelines (no build
step). The binding design/content specs are:

- `docs/superpowers/specs/2026-12-14-portfolio-astro-rebuild-design.md`
- `docs/superpowers/plans/2026-12-14-portfolio-astro-rebuild.md`

## Non-negotiables

- Visual source of truth: the approved prototype (navy/ivory/gold editorial
  system, tokens in `src/styles/tokens.css`). Do not revive the old pink
  design, Crimson Text, or the 4-page duplicated structure.
- Content lives in `src/data/*.ts` (facts) and `src/i18n/{en,it}.ts` (copy).
  Components contain no facts. EN/IT key parity is enforced by
  `scripts/validate-content.ts` — run it before every commit.
- Never publish unverified facts: job titles/dates, degrees, PhD status,
  certifications, standards-body roles, DOIs, metrics. Unverified ⇒ omit
  the item/section. Experience records carry `verification: 'public-site'`
  until the owner confirms them against the CV; production deploy is
  gated on owner approval.
- No placeholder text ("VERIFY…", "to verify"), no placeholder links, no CV
  button without real PDFs, no fake stats. The validator greps for these.
- No LinkedIn scraping and no secrets in client code. Publication sync (a
  later phase) must open human-review PRs, never auto-publish fuzzy matches.
- Accessibility: visible `:focus-visible`, landmarks, keyboard-operable
  navigation (native `<details>` mobile menu), `prefers-reduced-motion`,
  WCAG AA contrast. Content must render without client JS.
- Routes: `/en/` default, `/it/`; language switch is a real link with
  `hreflang`, never a JS toggle.

## Workflow

```bash
npm run dev        # local preview
npm run check      # astro check
npm run validate   # content gate
npm run build      # production build to dist/
```

Work on feature branches; **never merge to `main` or deploy without explicit
owner approval.** Legacy `/about.html` `/work.html` `/contact.html` are
static redirects in `public/`.
