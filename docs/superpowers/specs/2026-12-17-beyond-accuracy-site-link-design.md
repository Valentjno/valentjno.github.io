# Beyond Accuracy site link, hero Contact button, footer cleanup — design

Date: 2026-12-17. Branch: `feat/beyond-accuracy-site-link` (from `main` @ `a5f7d13`).
Status: awaiting owner approval of this design before implementation.

## Intent

Three small homepage changes requested by the owner:

1. Link the "Beyond Accuracy" publication smoothly from the Research list —
   **site only, no GitHub link** (owner's explicit choice, 2026-12-17).
2. Remove the `RESEARCH ↗` footer link (researchr.org).
3. Add a Contact entry in the first screen, directly under `EXPLORE RESEARCH ↗`.

## Verified facts (checked 2026-12-17, not assumed)

- Beyond Accuracy site is live: `https://beyond-accuracy.valentinomerlino.workers.dev/`
  returns HTTP 200, title "Beyond Accuracy: is a good score enough?".
- The GitHub repo `Valentjno/beyond-accuracy-energy-iot` exists but has no
  GitHub Pages site (API 404, no homepage, no HTML) — and per owner choice it
  is not linked from the portfolio.
- On the portfolio, Beyond Accuracy is publication #4 in
  `src/data/publications.ts`, status `under-review`, currently rendering a
  plain "Under review" span with no links.
- `RESEARCH ↗` appears only in `src/components/SiteFooter.astro` (link to
  `profile.researchr`); Google Scholar remains in the footer.
- Hero actions already use a flex container (`.hero-actions`); an unused
  `.btn-outline` style exists in `global.css` — the Contact button needs no
  new visual design.
- EN label "Contact" / IT "Contatti" already exist as `navContact` in both
  i18n files — reuse them; no new i18n keys, parity unchanged.

## Approaches considered

- **A. Inline in the publication row (chosen).** Optional `site` field on the
  publication data; the row's right-hand column (where `DOI ↗` already sits
  for published papers) gains a stacked `SITE ↗` link. No new section, same
  look EN/IT, reusable for future projects.
- **B. Featured spotlight card above the list (rejected).** More prominence,
  but a new design block + bilingual copy, and it would outweigh the three
  published papers for a still under-review manuscript.
- **C. Separate section/page inside the portfolio (rejected).** Duplicates
  the project site and adds maintenance for one paper.

## Changes (implementation scope)

1. `src/data/types.ts` — add optional `site?: string` to `Publication`
   (project site, distinct from the DOI `url`); remove `researchr` from
   `Profile`.
2. `src/data/publications.ts` — Beyond Accuracy gets
   `site: "https://beyond-accuracy.valentinomerlino.workers.dev/"`.
3. `src/data/profile.ts` — remove the now-unused `researchr` field
   (after grep confirms the footer was its only consumer).
4. `src/components/PublicationList.astro` — right column becomes a small
   stacked `.paper-links` group rendering, independently:
   under-review status (if any), `DOI ↗` (if published), `SITE ↗` (if
   `site`). Localized aria-labels following the existing `doiLabel` pattern
   (EN "Visit project site for …", IT "Visita il sito del progetto per …").
5. `src/components/Hero.astro` — second button under Explore Research:
   `<a class="btn btn-outline" href="#contact">{t.navContact} ↗</a>`.
6. `src/styles/global.css` — `.hero-actions`: column direction,
   left-aligned (stacked directly under, per owner's wording);
   `.paper-links`: flex column, right-aligned on desktop, left-aligned
   under the existing mobile breakpoint rule.
7. `src/components/SiteFooter.astro` — delete the `RESEARCH ↗` anchor.

Explicitly out of scope: GitHub repo link, GitHub Pages setup for the repo,
spotlight section, any copy rewrites, deployment (separate owner approval).

## Verification

- `npm run validate` (EN/IT parity + no placeholder links), `npm run check`,
  `npm run build` — all clean.
- Built `/en/` and `/it/` HTML contain the workers.dev URL, contain no
  `researchr`/`RESEARCH ↗`, and the hero contains the `#contact` button.
- Visual check of hero stacking and publication row on desktop + mobile
  widths before asking for deploy approval.

## Risks / notes

- If the project site moves domains later, the fix is one data line.
- Stacked hero buttons make the first screen slightly taller; the portrait
  column balances it. Side-by-side remains a one-line CSS revert if the
  owner prefers it after preview.
