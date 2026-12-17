import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { publications } from "../src/data/publications.ts";
import { experience } from "../src/data/experience.ts";
import { credentials } from "../src/data/credentials.ts";
import { ui } from "../src/i18n/index.ts";

const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);

const DOI_RE = /^10\.\d{4,9}\//;
for (const pub of publications) {
  if (pub.authors.length === 0 || pub.authors.some((a) => !a.trim()))
    fail(`publication "${pub.title}": empty author`);
  if (pub.year !== undefined && (pub.year < 2020 || pub.year > 2030))
    fail(`publication "${pub.title}": year ${pub.year} out of range`);
  if (!pub.title.trim() || !pub.venue.trim()) fail(`publication "${pub.title}": empty title/venue`);
  if (pub.status === "published") {
    if (!pub.doi || !DOI_RE.test(pub.doi)) fail(`publication "${pub.title}": published record needs a valid DOI`);
    else if (pub.url !== `https://doi.org/${pub.doi}`)
      fail(`publication "${pub.title}": url must be https://doi.org/<doi>, got "${pub.url}"`);
    if (pub.year === undefined) fail(`publication "${pub.title}": published record needs a year`);
  } else if (pub.doi || pub.url) {
    fail(`publication "${pub.title}": under-review record must not carry DOI/url (unverified metadata)`);
  }
  if (pub.site && !/^https:\/\//.test(pub.site))
    fail(`publication "${pub.title}": site url must be https`);
}

for (const role of experience) {
  if (!/\d{4}/.test(role.period)) fail(`role "${role.title}": period "${role.period}" has no year`);
  if (!role.title.trim() || !role.org.trim()) fail(`role "${role.title}": empty title/org`);
}

for (const cred of credentials) {
  if (!cred.issuer.trim() || !cred.titleKey.trim()) fail(`credential "${cred.titleKey}": empty issuer/titleKey`);
  if (cred.url && !/^https:\/\//.test(cred.url)) fail(`credential "${cred.titleKey}": url must be https`);
  for (const lang of ["en", "it"] as const) {
    if (!(cred.titleKey in ui[lang])) fail(`credential "${cred.titleKey}": titleKey missing in ${lang}`);
    if (!(cred.detailKey in ui[lang])) fail(`credential "${cred.detailKey}": detailKey missing in ${lang}`);
  }
}

// Verification gate: roles seeded from public sources must be explicitly
// owner-confirmed before production. Local mode warns; production mode
// (CONTENT_MODE=production, used by the future deploy workflow) fails.
const pending = experience.filter((r) => r.verification !== "owner-confirmed");
if (pending.length > 0) {
  const msg = `unconfirmed roles: ${pending.map((r) => r.title).join(", ")}`;
  if (process.env.CONTENT_MODE === "production") fail(msg);
  else console.warn(`validate-content: WARNING (local only): ${msg}`);
}

// Placeholder scan over content sources (data + i18n when present).
const PLACEHOLDER_RE = /VERIFY|to verify|Prototype content|lorem|placeholder/i;
const scanDirs = ["src/data", "src/i18n"];
for (const dir of scanDirs) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".ts")) continue;
    const text = readFileSync(join(dir, file), "utf8");
    // Strip the validator's own regex/comment mentions is unnecessary:
    // content files must simply never contain these tokens in copy/data.
    // A hit inside a comment is still a failure to fix by rewording.
    const match = text.match(PLACEHOLDER_RE);
    if (match) fail(`${dir}/${file}: placeholder token "${match[0]}" found`);
  }
}

// EN/IT key parity: every editorial key must exist in both languages.
const enKeys = Object.keys(ui.en).sort();
const itKeys = Object.keys(ui.it).sort();
if (enKeys.join("|") !== itKeys.join("|")) {
  fail(`i18n key mismatch. EN-only: [${enKeys.filter((k) => !itKeys.includes(k))}] IT-only: [${itKeys.filter((k) => !enKeys.includes(k))}]`);
}
for (const role of experience) {
  if (!(role.summaryKey in ui.en)) fail(`role "${role.title}": summaryKey "${role.summaryKey}" missing in en`);
  if (!(role.summaryKey in ui.it)) fail(`role "${role.title}": summaryKey "${role.summaryKey}" missing in it`);
}

if (errors.length > 0) {
  console.error(`validate-content: ${errors.length} error(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`OK: ${publications.length} publications, ${experience.length} roles, ${credentials.length} credentials`);
