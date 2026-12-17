# Valentino Merlino — portfolio

Personal portfolio of **Valentino Merlino, AI Safety Engineer & Researcher**.
Astro + TypeScript, bilingual (`/en/`, `/it/`), static output for GitHub Pages.

Design system: *Institutional Research × Security Intelligence* — midnight
navy `#101D2C`, warm ivory `#F4F1E9`, slate `#64758A`, muted gold `#B49A6C`;
Playfair Display (display), DM Sans (UI/body), DM Mono (metadata).
Authoritative refs: `docs/superpowers/specs/2026-12-14-portfolio-astro-rebuild-design.md`
and `docs/superpowers/plans/2026-12-14-portfolio-astro-rebuild.md`.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321/en/
npm run check      # astro check (types)
npm run validate   # content validation (DOIs, placeholder scan, EN/IT parity)
npm run build      # static output in dist/
npm run preview    # preview dist/ at http://localhost:4321
```

## Structure

```
src/
  components/   SiteHeader, Hero, PublicationList, ExperienceTimeline,
                CredentialsGrid, ProfileSection, ContactSection,
                SiteFooter, LanguageSwitch, HomePage
  data/         profile.ts, publications.ts, experience.ts, credentials.ts,
                types.ts — facts only, typed, no presentation
  i18n/         en.ts, it.ts — editorial copy per language (parity-checked)
  layouts/      BaseLayout.astro — head, SEO, hreflang, JSON-LD Person
  pages/        index.astro (→ /en/), en/index.astro, it/index.astro
  styles/       tokens.css, global.css
scripts/
  validate-content.ts
public/
  about.html, work.html, contact.html — legacy URL redirects
```

## Content rules

- Publications publish only with DOI-verified metadata (Crossref/OpenAlex);
  the sync workflow that proposes updates as review PRs is a later phase.
- No unverified titles, dates, degrees, certifications or metrics. Empty
  sections (e.g. credentials) are not rendered.
- No LinkedIn scraping; LinkedIn/Scholar/GitHub/Researchr are plain
  outbound links (footer + JSON-LD `sameAs`).
- No CV download CTA in the v1 homepage: it is added only together with
  real, public-safe PDFs under `public/cv/` (owner-supplied).

## Deployment

Not deployed from this branch yet. Production deploy (GitHub Actions →
GitHub Pages from `main`) happens only after owner review and approval.
**Do not merge this branch to `main` before the deploy workflow lands**:
the live site is served from the `main` branch root, which this branch
intentionally empties — merging first would take the site offline.
Legacy URLs `/about.html`, `/work.html`, `/contact.html` redirect to the
matching homepage sections.

© Valentino Merlino. Live site: https://valentjno.github.io
