# Beyond Accuracy Site Link Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Link Beyond Accuracy to its live project site from the Research list, add a Contact button under Explore Research in the hero, and remove the RESEARCH footer link — with no other visible changes.

**Architecture:** Extend the existing data-driven publication model with an optional `site` field (components render links generically from data, no per-paper special-casing). Hero reuses the existing unused `.btn-outline` style and the existing `navContact` i18n label. Footer cleanup removes the last consumer of `profile.researchr`, then the dead data field.

**Tech Stack:** Astro + TypeScript (static), `scripts/validate-content.ts` content gate, npm scripts (`validate`, `check`, `build`).

**Spec:** `docs/superpowers/specs/2026-12-17-beyond-accuracy-site-link-design.md`

## Global Constraints

- No placeholder text or links; every external URL must be real and verified (project site verified HTTP 200 on 2026-12-17).
- Facts live in `src/data/*.ts`, copy in `src/i18n/{en,it}.ts`; components contain no facts. EN/IT key parity is enforced by `npm run validate` — run it before every commit.
- Publication rules (validator): published ⇒ resolvable DOI with `url === https://doi.org/<doi>`; under-review ⇒ no `doi`/`url`. The new `site` field is separate from `url` and must not trip the under-review guard.
- Owner choice (2026-12-17): Beyond Accuracy links the **site only — never the GitHub repo**.
- Accessibility: every link gets a descriptive localized `aria-label`; content renders without client JS; visible focus styles already exist globally.
- Work on branch `feat/beyond-accuracy-site-link`; **never merge to `main` or deploy without explicit owner approval**.
- No unit-test runner exists in this project; the test cycle per task is `npm run validate && npm run check && npm run build` plus `grep` assertions on `dist/en/index.html` and `dist/it/index.html`.

## Review Focus

1. **Project site URL dies or moves** — a reasonable visitor expects `SITE ↗` to resolve. Pinned in Task 1 (exact URL grepped once per language in dist output) and re-checked live with `curl` in Task 3.
2. **Under-review guard interaction** — adding `site` to an under-review record must not be treated as a DOI/`url`. Pinned in Task 1: validator passes; Beyond Accuracy row shows status + site, the other under-review row (Digital Twins) shows status only, published rows show DOI only (exactly one workers.dev URL per built page).
3. **Mobile publication row layout** — at ≤760px the links wrapper (not the individual link) must land in grid column 2, left-aligned and stacked. Pinned in Task 1 CSS step (mobile rule moves `grid-column` to `.paper-links`).
4. **Hero button stacking overflow** — two stacked buttons must fit a 360px viewport with no horizontal scroll. Pinned in Task 2 (column flex, left-aligned, content-width buttons; portrait already `display:none` on mobile).
5. **Dead `researchr` leftovers** — removing the footer link but leaving a data consumer (or vice versa) breaks `astro check` or ships a dead field. Pinned in Task 3: `grep -r researchr src/` returns zero hits and `npm run check` is clean.

---

### Task 1: Beyond Accuracy site link (data, rendering, CSS, validator guard)

**Files:**
- Modify: `src/data/types.ts:10-13` (add `site` to `Publication`)
- Modify: `src/data/publications.ts:58-65` (Beyond Accuracy record)
- Modify: `scripts/validate-content.ts` (after line 25, https guard for `site`)
- Modify: `src/components/PublicationList.astro:12` and `:43-55` (aria label + right-column rendering)
- Modify: `src/styles/global.css:86-88` and `:161` (`.paper-links` stack + mobile rule)

**Interfaces:**
- Consumes: existing `Publication` records and the `doiLabel` aria-label pattern in `PublicationList.astro:11-12`.
- Produces: `Publication.site?: string` — optional project-site URL, rendered generically by `PublicationList` for any record that carries it.

- [ ] **Step 1: Write the failing check**

```bash
grep -r "beyond-accuracy.valentinomerlino.workers.dev" src dist/en/index.html dist/it/index.html || echo ABSENT
```

Expected: `ABSENT` (no matches).

- [ ] **Step 2: Implement the data layer**

In `src/data/types.ts`, inside `Publication`, after the `url` field:

```ts
  /** Optional external project site (not a DOI resolver URL). */
  site?: string;
```

In `src/data/publications.ts`, Beyond Accuracy record only, after `status: "under-review",`:

```ts
    site: "https://beyond-accuracy.valentinomerlino.workers.dev/",
```

In `scripts/validate-content.ts`, after the under-review guard block (line 25), inside the publication loop:

```ts
  if (pub.site && !/^https:\/\//.test(pub.site))
    fail(`publication "${pub.title}": site url must be https`);
```

- [ ] **Step 3: Implement the rendering**

In `src/components/PublicationList.astro`, after the `doiLabel` const (line 12) add:

```ts
const siteLabel = lang === "en" ? "Visit project site for" : "Visita il sito del progetto per";
```

Replace the current right-column conditional (lines 43-55) with independent blocks inside a stack wrapper:

```astro
<div class="paper-links">
  {pub.status === "under-review" && (
    <span class="paper-link paper-status">{t.pubUnderReview}</span>
  )}
  {pub.status === "published" && pub.url && (
    <a
      class="paper-link"
      href={pub.url}
      target="_blank"
      rel="noopener"
      aria-label={`${doiLabel} ${pub.title}`}
    >
      DOI ↗
    </a>
  )}
  {pub.site && (
    <a
      class="paper-link"
      href={pub.site}
      target="_blank"
      rel="noopener"
      aria-label={`${siteLabel} ${pub.title}`}
    >
      SITE ↗
    </a>
  )}
</div>
```

In `src/styles/global.css`, after the `.paper-link:hover` rule (line 88) add:

```css
.paper-links { display: flex; flex-direction: column; align-items: flex-end; gap: 7px; padding-top: 5px; }
.paper-links .paper-link { padding-top: 0; }
```

In the mobile block, replace line 161 (`.paper-link { grid-column: 2; text-align: left; padding-top: 0; }`) with:

```css
  .paper-links { grid-column: 2; align-items: flex-start; padding-top: 0; }
  .paper-link { text-align: left; }
```

- [ ] **Step 4: Run verification**

Run: `npm run validate && npm run check && npm run build`
Expected: validator `OK:`, astro check clean, build succeeds.

Run: `grep -o "beyond-accuracy.valentinomerlino.workers.dev" dist/en/index.html | wc -l; grep -o "beyond-accuracy.valentinomerlino.workers.dev" dist/it/index.html | wc -l`
Expected: `1` and `1` (Beyond Accuracy only — pins Review Focus 1 and 2).

- [ ] **Step 5: Commit**

```bash
git add src/data/types.ts src/data/publications.ts scripts/validate-content.ts src/components/PublicationList.astro src/styles/global.css
git commit -m "feat: link Beyond Accuracy to its project site in research list"
```

### Task 2: Hero Contact button under Explore Research

**Files:**
- Modify: `src/components/Hero.astro:29-31` (add second anchor)
- Modify: `src/styles/global.css:59` (`.hero-actions` stacking)

**Interfaces:**
- Consumes: existing i18n key `navContact` ("Contact" / "Contatti") and the existing `.btn-outline` style (`global.css:63-64`). No new i18n keys.
- Produces: hero renders Explore Research (gold) with Contact (outline) directly beneath it, linking to `#contact`.

- [ ] **Step 1: Write the failing check**

```bash
npm run build >/dev/null 2>&1; grep -c 'btn-outline' dist/en/index.html dist/it/index.html
```

Expected: `0` in both files.

- [ ] **Step 2: Implement**

In `src/components/Hero.astro`, inside `.hero-actions` after the Explore Research anchor (line 30) add:

```astro
<a class="btn btn-outline" href="#contact">{t.navContact} ↗</a>
```

In `src/styles/global.css`, replace line 59 with:

```css
.hero-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; margin-top: 36px; }
```

- [ ] **Step 3: Run verification**

Run: `npm run validate && npm run check && npm run build`
Expected: all clean (parity unchanged — no new keys).

Run: `grep -o 'href="#contact">Contact' dist/en/index.html; grep -o 'href="#contact">Contatti' dist/it/index.html`
Expected: one match per file.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.astro src/styles/global.css
git commit -m "feat: add Contact button under Explore Research in hero"
```

### Task 3: Remove RESEARCH footer link and dead `researchr` data

**Files:**
- Modify: `src/components/SiteFooter.astro:29-36` (delete anchor)
- Modify: `src/data/profile.ts:12` (delete `researchr` field)
- Modify: `src/data/types.ts:40` (delete `researchr` from `Profile`)

**Interfaces:**
- Consumes: Task 1's updated `types.ts` (same file, non-overlapping lines).
- Produces: `Profile` without `researchr`; footer shows LinkedIn / GitHub / Scholar only.

- [ ] **Step 1: Write the failing check**

```bash
grep -rn "researchr" src/ | wc -l
```

Expected: `3` or more hits before the change (footer usage, profile data, type).

- [ ] **Step 2: Implement**

Delete the entire `RESEARCH ↗` anchor block in `SiteFooter.astro` (lines 29-36).
Delete the `researchr:` line in `src/data/profile.ts`.
Delete the `researchr: string;` line in the `Profile` interface in `src/data/types.ts`.

- [ ] **Step 3: Run verification**

Run: `grep -rn "researchr" src/ || echo CLEAN`
Expected: `CLEAN`.

Run: `npm run validate && npm run check && npm run build`
Expected: all clean.

Run: `grep -o -i "researchr" dist/en/index.html dist/it/index.html | wc -l; grep -o "beyond-accuracy.valentinomerlino.workers.dev" dist/en/index.html | wc -l`
Expected: `0` for researchr in both files; `1` for the site URL (still present after cleanup).

Run: `curl -s -o /dev/null -w "%{http_code}" https://beyond-accuracy.valentinomerlino.workers.dev/`
Expected: `200` (link target still live at merge time — Review Focus 1).

- [ ] **Step 4: Commit**

```bash
git add src/components/SiteFooter.astro src/data/profile.ts src/data/types.ts
git commit -m "feat: remove RESEARCH footer link and dead researchr data"
```

## Final verification (after Task 3, before asking for deploy approval)

- [ ] `git status` clean on `feat/beyond-accuracy-site-link`; `git log --oneline main..HEAD` shows exactly the spec commit + 3 feature commits.
- [ ] `npm run validate && npm run check && npm run build` all clean from a fresh shell state.
- [ ] Serve `dist/` (`npm run preview` or equivalent) and visually check EN + IT at desktop and ~360px widths: hero stacking, Beyond Accuracy row (status + SITE), other rows unchanged, footer without RESEARCH.
- [ ] Stop. Do not merge or deploy — present the preview result and wait for explicit owner approval.
