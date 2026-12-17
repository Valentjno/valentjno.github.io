# Portfolio rebuild — Astro, EN/IT (design)

Date: 2026-12-14 · Owner-approved in chat: **reuse `valentjno.github.io`**,
**AI Safety Engineer lead positioning**, build locally on a staging branch,
**no production deploy without owner approval**.

## Intent and why

Replace the current 4-page hand-written HTML site (pink palette, duplicated
embedded CSS/JS, English only) with a bilingual Astro + TypeScript portfolio
that follows the approved HTML prototype as visual source of truth:
**Institutional Research × Security Intelligence** — editorial, restrained,
precise; a personal profile at a respected research institute. Source docs:
prototype `index.html` (attached) and `AGENT_HANDOFF.md` (attached).

## Goals

- `/en/` (default) and `/it/` canonical routes, server-rendered, no
  client-JS dependency for content; `hreflang`, language-specific
  title/description.
- Homepage matching the prototype hierarchy: sticky header (VM. brand,
  Research/Experience/Credentials/About/Contact, language link, mobile menu),
  navy asymmetrical hero (eyebrow, large serif name, role copy, meta tags,
  CTAs, portrait/monogram card), Research & publications, Experience
  timeline, Credentials, Profile/About, Contact, footer.
- Content separated from presentation: typed TS data in `src/data/`,
  editorial copy in `src/i18n/en.ts` / `it.ts`, components in
  `src/components/`, tokens in `src/styles/tokens.css`.
- Publication sync architecture: scheduled workflow queries
  Crossref/OpenAlex (ORCID iD anchor if/when owner provides it), normalizes,
  validates, and opens a **review PR** — never auto-publishes fuzzy matches.
  No LinkedIn scraping, no browser secrets.
- GitHub Pages deployment via GitHub Actions (source = Actions artifact),
  least-privilege permissions, manual dispatch for refresh.
- Accessibility WCAG AA: landmarks, visible focus, keyboard mobile menu,
  `prefers-reduced-motion`, responsive at 360/768/1024/1440px.

## Non-goals / anti-goals

- No reuse of the previous site's design, palette, or copy structure.
- No fabricated facts: titles, dates, degrees, certifications, DOIs,
  metrics. Unverified ⇒ omitted or section not rendered.
- No placeholder CV link, no fake stats, no generic LinkedIn URL.
- No client-side language toggle as the i18n mechanism (prototype-only).
- No deploy to production without explicit owner review/approval.

## Constraints (verified 2026-12-14)

- `Valentjno/valentino-merlino-site` returned 404 via `gh`/web; the named
  repo in the handoff does not exist. `valentino-merlino-website` is an
  unrelated 2025 Streamlit experiment. **Decision: build in the existing
  `valentjno.github.io` repo** so the live URL and clean `/en/` `/it/` routes
  are preserved; work on a staging branch, merge to `main` only after owner
  approval.
- Old repo `CLAUDE.md` ("no build step, static HTML only") is superseded by
  this rebuild and will be replaced.
- Local toolchain: Node v24.10.0, npm 11.6.1. No portrait or CV files exist
  in the repo today.

## Approaches considered

- **A. New repo `valentino-merlino-site`** — clean parallel build, but
  project-site URL gets a `/valentino-merlino-site/` base path (dirty
  routes, needs redirects from the old user site). Rejected: repo did not
  exist, URL regression.
- **B. Astro in `valentjno.github.io` (chosen)** — URL continuity, clean
  routes, Actions deploy; risk of big-bang swap mitigated by staging
  branch + no-deploy-without-approval gate.
- **C. Hand-written HTML following the prototype** — fastest, but violates
  the handoff (Astro/TS, route-based i18n, typed content, sync workflows).
  Rejected.

## Content: eliminate first, then keep/migrate

### Eliminate (Phase 0)

- Old design system in full: `#f78da7` pink, teal accents, footer gradient,
  Crimson Text body serif, `nav-cards`/`nav-tabs`, repeated fade-in
  animations, `outline:none` (a11y violation), rounded pills.
- 4-page structure with CSS/JS copied four times (~80 KB duplicated).
- Prototype placeholders: fake stats (`02/03/AI/EU*`), yellow prototype
  notices, "VERIFY DATES" / "DOI to verify" text, placeholder CV path,
  generic `https://www.linkedin.com/` footer link, `twitter.com` placeholder.
- Second-person copy in old `about.html` ("Your Approach", "you shifted…"),
  biography duplicated across index/about/work.
- Generic skills list (languages/tools/soft skills) from old `work.html`.
- Old `CLAUDE.md`/`README.md` design rules (replaced).

### Keep / migrate (with verification status)

Verified against Crossref on 2026-12-14 — publish with DOI links:

- Hentous, Merlino, Kenaza, Mahmoudi, Allegra — "AI-driven security
  solutions for IoMT devices: A survey", *Internet of Things* 38 (2026),
  DOI `10.1016/j.iot.2026.101991`.
- Merlino, Allegra — "Energy-based approach for attack detection in IoT
  devices: A survey", *Internet of Things* 27 (2024),
  DOI `10.1016/j.iot.2024.101306`.

From the current public site — migrate only after owner confirms against CV
(this build may render them locally for owner review, production gate
remains): Accenture Assistant Manager AI Security, Responsible AI, Málaga,
May 2025–Present; DEKRA Digital Senior AI Security Consultant, Nov 2023–
Mar 2025; Leonardo Data Scientist, Rome, Feb 2020–Nov 2023. Contact:
`valentinomerlino@protonmail.com`, `linkedin.com/in/valentinomerlino`
(already published on the live site; owner to confirm exact URL), GitHub
`Valentjno`, Researchr alias.

Hold until owner confirms (conflicting sources): PhD at University of
Catania — old site states two different topics (energy-based IoT detection
vs LLM prompt-injection robustness) and 2022–Present; OWASP AI Exchange /
CEN-CENELEC JTC 21 exact roles; ISO 42001 project framing; any
certifications (none may be invented — if none verified, Credentials shows
education/community only, or is omitted).

Approach themes from old site (threat modeling, adversarial testing,
practical security) survive as About focus tags, rewritten in first person.

### New, from the prototype (visual source of truth)

Tokens: navy `#101D2C`, ivory `#F4F1E9`, slate `#64758A`, muted gold
`#B49A6C`, paper `#FBFAF7`; Playfair Display (display), DM Sans (UI/body),
DM Mono (metadata); max-width 1160px, thin rules, asymmetrical hero.
AI Safety Engineer lead positioning (owner decision): hero title/SEO lead
with AI Safety; IoT/IoMT + energy-based detection appear as research
specialization, not the primary identity.

## Builder's calls (already decided, reversible)

- Monogram portrait card until owner supplies an approved `portrait.webp`;
  CV download CTA hidden until real EN/IT PDFs exist in `public/cv/`.
- Contact v1: `mailto:` only (prototype); Formspree form deferred — owner
  may override.
- Unverified/empty sections (e.g. certifications) render nothing rather
  than placeholder cards.
- Fonts: Google Fonts via `<link>` in v1 (as prototype); self-hosting is a
  later optimization, noted not planned now.
- Publication sync v1: curated data file + validation script + scheduled
  workflow stub that opens review PRs; ORCID-anchored auto-discovery
  enabled only when owner provides an ORCID iD.

## Owners to supply before production (not blocking local homepage)

Exact LinkedIn URL confirmation; ORCID iD (optional, needed for auto-sync);
CV PDFs EN+IT; approved portrait; confirmed titles/dates/places for the
three roles; PhD topic/status/dates/institution; standards-body roles;
real certification list (issuer, dates, credential URL) or confirmation
there are none to publish.

## Acceptance criteria

EN/IT render fully without JS · language switch links equivalent routes ·
mobile menu keyboard/touch operable · no placeholder external links or CV ·
no unverified facts/metrics · Publications show verified DOI metadata ·
content validation fails build on broken local assets · responsive +
reduced-motion + AA contrast · clean-checkout production build succeeds ·
deploy only after owner approval.
