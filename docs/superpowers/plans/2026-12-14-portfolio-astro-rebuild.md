# Portfolio Astro Rebuild — Homepage (EN/IT) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the bilingual Astro + TypeScript homepage in `valentjno.github.io` on a staging branch, faithful to the approved prototype, rendering locally at `/en/` and `/it/` with verified content only — no production deploy.

**Architecture:** One Astro layout + eight section components fed by typed data (`src/data/`) and separate editorial copy (`src/i18n/`). Static output, GitHub Pages-ready via Actions later (separate plan). Content validation script gates the build.

**Tech Stack:** Astro (latest, `npm create astro@latest` non-interactive), TypeScript, `@astrojs/check`, `tsx` (dev, for validation script only). No runtime UI framework, no client framework JS.

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-astro-rebuild-design.md`

## Global Constraints

- Reuse repo `valentjno.github.io`; work on branch `feat/astro-rebuild`; **no push/deploy to production without owner approval**.
- AI Safety Engineer lead positioning (owner decision 2026-12-14).
- Prototype is visual source of truth: navy `#101D2C`, ivory `#F4F1E9`, slate `#64758A`, gold `#B49A6C`, paper `#FBFAF7`; Playfair Display + DM Sans + DM Mono; max-width 1160px.
- No unverified facts, no fake stats, no placeholder links/CV, no LinkedIn scraping.
- Publications publish only with DOI-verified metadata (Crossref, 2026-12-14).
- Routes: `/en/` default, `/it/`; `hreflang` both ways; content renders without client JS.
- WCAG AA: visible focus (never `outline:none`), landmarks, keyboard-operable mobile menu, `prefers-reduced-motion`.
- Old root `*.html`, old `CLAUDE.md` design rules, and pink design system are deleted/replaced only in Task 6, after local build verification.

## Review Focus

- **Missing CV PDF / portrait asset** → CV CTA and portrait image must be absent (monogram only); a reasonable visitor must never hit a 404. Pinned in Task 4 test (grep dist: no `valentino-merlino-cv.pdf` href while file absent).
- **Empty/unverified credentials** → section renders nothing for empty data; no fake cards. Pinned in Task 4 test (build with empty credentials array ⇒ no `id="credentials"`).
- **EN/IT key drift** → `en.ts`/`it.ts` key sets must be identical; pinned by validate script in Task 3.
- **Mobile nav without JS** → nav links reachable with JS disabled (native `<details>` disclosure, links always in DOM). Pinned in Task 5 (curl output contains nav links; no JS needed to expose them).
- **External links** → `target="_blank" rel="noopener"` + meaningful `aria-label` on every outbound link; pinned by grep in Task 6.
- **Reduced motion / no-JS content** → all sections present in SSR HTML; pinned by dist grep in Task 6.

## Out of scope (separate plan, after owner review)

Publication sync workflow (`refresh-content.yml`, ORCID anchor, review PRs), `deploy.yml`, CV PDFs, real portrait, Formspree, sitemap/OG image assets, custom domain, analytics. This plan leaves extension points: `src/data/publications.ts` shape and `scripts/validate-content.ts` are the sync contract.

---

### Task 1: Branch, Astro scaffold, tokens, base layout shell

**Files:**
- Create: `astro.config.mjs`, `tsconfig.json`, `package.json` (via npm), `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`, `src/styles/global.css`, `src/pages/en/index.astro` (placeholder main), `src/pages/it/index.astro` (placeholder), `src/pages/index.astro` (redirect to `/en/`)
- Create (keep): nothing deleted yet.

**Interfaces:**
- Consumes: prototype CSS in attached `index.html` (tokens at lines 11–16, layout rules).
- Produces: `BaseLayout.astro` with props `{ lang: 'en'|'it', title: string, description: string }`, slot for page content, `hreflang` links to `/en/` and `/it/`, font links (Playfair Display 400–600, DM Sans 400–700, DM Mono 400–500), `<main>` landmark handled by pages.

- [ ] **Step 1: Create staging branch and scaffold**

```bash
git checkout -b feat/astro-rebuild
npm create astro@latest . -- --template minimal --typescript strict --no-git --skip-install --yes
npm install && npm install -D @astrojs/check typescript tsx
```

Expected: `package.json` with `astro`, `dev`/`build`/`check` scripts; old root `*.html` untouched.

- [ ] **Step 2: Write failing check — routes do not exist yet**

Run: `npm run build && ls dist/en/index.html dist/it/index.html`
Expected: FAIL (`ls: cannot access ...`) before pages exist.

- [ ] **Step 3: Implement config, tokens, global CSS, layout, placeholder pages**

`astro.config.mjs`: `site: 'https://valentjno.github.io'`, `output: 'static'`.
Port prototype `:root` tokens verbatim into `tokens.css`; port layout/component rules into `global.css` with these mandated fixes: add `:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px }`, keep the `prefers-reduced-motion` block, drop `backdrop-filter` reliance (keep visual but content must not depend on it). Pages render `<BaseLayout lang="en" title="Valentino Merlino — AI Safety Engineer & Researcher" description="…"><main id="home"><h1>Valentino Merlino</h1></main></BaseLayout>`; root `index.astro` is a meta-refresh/canonical redirect page to `/en/`.

- [ ] **Step 4: Run check + build**

Run: `npx astro check && npm run build`
Expected: PASS, `dist/en/index.html`, `dist/it/index.html`, `dist/index.html` exist.

- [ ] **Step 5: Commit**

```bash
git add astro.config.mjs tsconfig.json package.json package-lock.json src/
git commit -m "feat: scaffold Astro TS site with prototype tokens and EN/IT shell"
```

### Task 2: Typed content data + validation script

**Files:**
- Create: `src/data/types.ts`, `src/data/profile.ts`, `src/data/publications.ts`, `src/data/experience.ts`, `src/data/credentials.ts`, `scripts/validate-content.ts`
- Test: `scripts/validate-content.ts` (run as test)

**Interfaces:**
- Produces types:
  - `Publication { title: string; authors: string[]; year: number; venue: string; volume?: string; doi: string; url: string; tags: string[] }`
  - `Role { title: string; org: string; location: string; period: string; summaryKey: string; verification: 'public-site' | 'owner-confirmed' }`
  - `Credential { kind: 'education'|'certification'|'community'; issuer: string; titleKey: string; detailKey: string; url?: string }`
  - `Profile { name, email, linkedin, github, researchr }`
- Consumes: nothing. Later tasks import these exact names.

- [ ] **Step 1: Write failing validation run**

Run: `npx tsx scripts/validate-content.ts`
Expected: FAIL (file missing).

- [ ] **Step 2: Implement data with verified values only**

`publications.ts` (Crossref-verified 2026-12-14):
1. `{ title: "AI-driven security solutions for IoMT devices: A survey", authors: ["Islam Hentous","Valentino Merlino","Tayeb Kenaza","Saïd Mahmoudi","Dario Allegra"], year: 2026, venue: "Internet of Things", volume: "38", doi: "10.1016/j.iot.2026.101991", url: "https://doi.org/10.1016/j.iot.2026.101991", tags: ["IoMT","AI security","Survey"] }`
2. `{ title: "Energy-based approach for attack detection in IoT devices: A survey", authors: ["Valentino Merlino","Dario Allegra"], year: 2024, venue: "Internet of Things", volume: "27", doi: "10.1016/j.iot.2024.101306", url: "https://doi.org/10.1016/j.iot.2024.101306", tags: ["IoT security","Energy-based detection","Machine learning"] }`

`experience.ts`: the three roles from the live site (titles/orgs/locations/periods exactly as on `work.html`), `verification: 'public-site'`, summaries via i18n keys (`roleAccenture`, `roleDekra`, `roleLeonardo`).
`credentials.ts`: `export const credentials: Credential[] = []` in v1 (rendering rule in Task 4). `profile.ts`: email/linkedin/github/researchr URLs as published today.

- [ ] **Step 3: Implement validator**

`validate-content.ts` asserts, exiting non-zero with the offending item named: every publication has non-empty `doi` matching `/^10\.\d{4,9}\//` and `url === "https://doi.org/" + doi`; authors non-empty; years 2020–2030; no string anywhere in `src/data` or `src/i18n` matches `/VERIFY|to verify|Prototype content|placeholder|lorem/i`; every `Role.period` matches `/\d{4}/`; EN/IT key parity is checked in Task 3 (import both, compare `Object.keys`).

- [ ] **Step 4: Run validator**

Run: `npx tsx scripts/validate-content.ts`
Expected: PASS (`OK: N publications, M roles`).

- [ ] **Step 5: Commit**

```bash
git add src/data/ scripts/validate-content.ts
git commit -m "feat: typed verified content data and validation script"
```

### Task 3: i18n editorial copy (EN/IT) with key parity

**Files:**
- Create: `src/i18n/en.ts`, `src/i18n/it.ts`, `src/i18n/index.ts` (`export type Lang = 'en' | 'it'`, `export const ui: Record<Lang, typeof en>`)
- Modify: `scripts/validate-content.ts` (add parity check)

**Interfaces:**
- Produces: `ui.en` / `ui.it` with exactly the prototype copy keys: `navResearch, navExperience, navCredentials, navAbout, navContact, heroEyebrow, heroCopy, heroMetaOne, heroMetaTwo, ctaResearch, portraitLabel, researchEyebrow, researchTitle, researchIntro, expEyebrow, expTitle, expIntro, roleAccenture, roleDekra, roleLeonardo, credEyebrow, credTitle, credIntro, aboutEyebrow, aboutTitle, quote, aboutP1, aboutP2, contactEyebrow, contactTitle, contactText, footerRights`.
- EN values: prototype EN strings verbatim, minus placeholder sentences (role summaries replaced by concise first-person lines derived from live-site facts; no "VERIFY" text).
- IT values: prototype IT strings, same deletions. Paper titles, org and credential names stay untranslated.

- [ ] **Step 1: Write failing parity check**

Extend validator: compare sorted keys of `en` and `it`.
Run: `npx tsx scripts/validate-content.ts`
Expected: FAIL (i18n files missing).

- [ ] **Step 2: Implement en.ts/it.ts/index.ts**, then validator parity (import from `../src/i18n/index.ts`).

- [ ] **Step 3: Run validator + astro check**

Run: `npx tsx scripts/validate-content.ts && npx astro check`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/ scripts/validate-content.ts
git commit -m "feat: EN/IT editorial copy with key-parity validation"
```

### Task 4: Section components (hero, publications, experience, credentials, profile, contact)

**Files:**
- Create: `src/components/SiteHeader.astro`, `LanguageSwitch.astro`, `Hero.astro`, `PublicationList.astro`, `ExperienceTimeline.astro`, `CredentialsGrid.astro`, `ProfileSection.astro`, `ContactSection.astro`, `SiteFooter.astro`

**Interfaces:**
- Every section component: props `{ lang: Lang }`, reads `ui[lang]`, imports data from `src/data/*`. Section ids: `research`, `experience`, `credentials`, `about`, `contact` (prototype anchors).
- `Hero`: eyebrow, `<h1>Valentino<br><em>Merlino.</em></h1>`, `heroCopy`, meta spans, CTA to `#research`, monogram card (`VM`, `portraitLabel`). **No stats strip, no CV button** (no PDF yet). Portrait: if `public/assets/portrait.webp` exists render `<img>` with width/height + alt, else monogram — v1 monogram always.
- `PublicationList`: maps `publications`, year column, serif title, authors joined `, `, meta line `venue · volume · year`, tags, link `DOI ↗` to `url` with `target="_blank" rel="noopener"` and `aria-label={title + " on DOI"}`.
- `ExperienceTimeline`: aside (title/intro) + timeline from `experience.ts`, `summaryKey` resolved via `ui[lang]`.
- `CredentialsGrid`: if `credentials.length === 0` renders nothing (no empty section, no nav anchor target issue — header link still points to `#credentials`; acceptable only if section exists… therefore: render the section shell with eyebrow/title/intro **only** when data non-empty, and Task 5 rewires the header Credentials link conditionally). v1 expected output: section absent.
- `ContactSection`: mailto button `valentinomerlino@protonmail.com`.
- `SiteFooter`: `© {year} VALENTINO MERLINO · AI SAFETY & RESEARCH` (build-time year), links LinkedIn/GitHub/Researchr with `rel="noopener"`.
- `LanguageSwitch`: plain `<a href={lang === 'en' ? '/it/' : '/en/'} hreflang>` showing the other language code; no JS.

- [ ] **Step 1: Write failing build test**

Run: `npm run build && grep -q 'id="research"' dist/en/index.html`
Expected: FAIL (components not yet wired).

- [ ] **Step 2: Implement the nine components** per interfaces above, porting prototype markup/classes into `global.css` as needed (paper rows, timeline dots, cred grid, buttons). No fake stats, no notices.

- [ ] **Step 3: Run build tests**

Run: `npm run build && grep -q '10.1016/j.iot.2024.101306' dist/en/index.html && grep -q '10.1016/j.iot.2026.101991' dist/it/index.html && ! grep -q 'valentino-merlino-cv.pdf' dist/en/index.html && ! grep -q 'id="credentials"' dist/en/index.html`
Expected: PASS (DOI links both langs; no CV href; credentials absent while data empty).

- [ ] **Step 4: Commit**

```bash
git add src/components/ src/styles/global.css
git commit -m "feat: homepage section components from prototype, no placeholders"
```

### Task 5: Wire EN/IT routes, header with no-JS mobile menu

**Files:**
- Modify: `src/pages/en/index.astro`, `src/pages/it/index.astro`, `src/components/SiteHeader.astro`, `src/layouts/BaseLayout.astro`
- Create: `src/components/HomePage.astro` (props `{ lang }`, composes all sections inside `<main id="home">`)

**Interfaces:**
- `HomePage.astro` order: `Hero`, `PublicationList` (section#research), `ExperienceTimeline` (#experience), `CredentialsGrid` (#credentials, conditional), `ProfileSection` (#about), `ContactSection` (#contact).
- `SiteHeader`: desktop links always rendered; mobile menu = `<details class="menu">` with `<summary>` toggle (keyboard/touch/no-JS accessible), links close by navigation. Active-section highlighting: tiny inline script allowed (progressive enhancement only) — content must not depend on it.
- Header Credentials link rendered only when `credentials.length > 0` (import data directly).
- `BaseLayout` gets `lang` attr on `<html>`, `hreflang` alternates, OG tags (`og:title/description/type=website`, canonical from `site` + route), JSON-LD `Person` (name, email, sameAs: linkedin/github/researchr).

- [ ] **Step 1: Write failing route test**

Run: `npm run build && grep -q 'hreflang="it"' dist/en/index.html && grep -q 'id="experience"' dist/it/index.html`
Expected: FAIL before wiring.

- [ ] **Step 2: Implement HomePage composition, routes, header, layout SEO.**

- [ ] **Step 3: Run tests**

Run: `npm run build && npx astro check && npx tsx scripts/validate-content.ts`
Expected: PASS. Then: `npm run preview -- --port 4321` in background; `curl -s localhost:4321/en/ | grep -o 'href="#research"'` shows nav without JS: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/pages/ src/components/HomePage.astro src/components/SiteHeader.astro src/layouts/BaseLayout.astro
git commit -m "feat: wire EN/IT homepage routes, no-JS mobile menu, SEO/hreflang"
```

### Task 6: Cleanup old site, docs, full local verification

**Files:**
- Delete: `index.html`, `about.html`, `work.html`, `contact.html` (root, superseded by Astro `src/pages/`)
- Modify: `README.md` (Astro dev/build/deploy-from-Actions later), `CLAUDE.md` (new stack/design tokens; remove no-build rule)
- Delete: none else. Old files remain recoverable from `main` history.

**Interfaces:** none new. Produces the handoff-ready local build.

- [ ] **Step 1: Write failing verification suite run**

Run: `npm run build && npx astro check && npx tsx scripts/validate-content.ts && grep -ri "VERIFY DATES\|Prototype content\|twitter.com" dist/ src/`
Expected: FAIL while old files/strings exist (grep finds matches in root html / placeholder remnants).

- [ ] **Step 2: Remove old pages, replace README/CLAUDE.md, fix any grep hits.**

- [ ] **Step 3: Full verification**

```bash
npm run build && npx astro check && npx tsx scripts/validate-content.ts
grep -q 'href="/it/"' dist/en/index.html && grep -q 'hreflang="en"' dist/it/index.html
! grep -rq "VERIFY\|to verify\|Prototype content\|lorem" dist/en dist/it
grep -q 'rel="noopener"' dist/en/index.html
ls dist/en/index.html dist/it/index.html dist/index.html
```

Expected: all PASS, exit 0. Manual spot-checks (owner review artifact): preview at 360/768/1024/1440 widths, keyboard-only tab through header/menu/links, reduced-motion emulated — record results in PR/branch notes, not code.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "refactor: remove legacy static pages, update docs for Astro site"
```

- [ ] **Step 5: Report, do not deploy**

Summarize branch, build output, and the owner-pending list (CV PDFs, portrait, ORCID iD, role/PhD confirmation, exact LinkedIn URL). Stop before any push to `origin`/merge to `main` pending owner approval.

## Self-Review

- Spec coverage: goals → Tasks 1–6; eliminate/keep lists → Tasks 2–4 (data) and 6 (files); sync/deploy/CV/portrait/Formspree → explicitly out of scope above with extension points named; acceptance criteria → Task 6 greps + validator.
- Step scan: no step requires an unnamed decision; the one visual judgment (CSS port) is bounded by "prototype markup/classes" + mandated a11y fixes.
- Type consistency: `Publication/Role/Credential/Profile`, `Lang`, `ui[lang]`, section ids, and data file names are used identically in Tasks 2–5.
- Review Focus: each of the six lines has a owning-task test (Tasks 3, 4, 5, 6 greps/validator).
- Proportion: plan is shorter than the code it describes; code bodies appear only where the spec pins exact values (DOI records, copy keys).
