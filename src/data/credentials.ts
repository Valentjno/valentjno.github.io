import type { Credential } from "./types";

// Education, professional certification and standards-body activities
// from the owner's CV (research-programs-postdoc, 2026-12-14). The
// Learn Prompting certificate is verified at its public credential URL
// (AIRTP+ Exam — Valentino Merlino); no issue date is stated there in
// text form, so none is published. No other certifications are claimed.
export const credentials: Credential[] = [
  {
    kind: "education",
    issuer: "University of Catania",
    titleKey: "credPhdTitle",
    detailKey: "credPhdDetail",
  },
  {
    kind: "education",
    issuer: "University of Catania",
    titleKey: "credMscTitle",
    detailKey: "credMscDetail",
  },
  {
    kind: "certification",
    issuer: "Learn Prompting",
    titleKey: "credCertTitle",
    detailKey: "credCertDetail",
    url: "https://beta.learnprompting.org/certificate/exam/f7849de9-9e89-4833-85dc-1e1fa4c4c863",
  },
  {
    kind: "community",
    issuer: "OWASP AI Exchange",
    titleKey: "credOwaspTitle",
    detailKey: "credOwaspDetail",
  },
  {
    kind: "community",
    issuer: "ISO/IEC JTC 1/SC 42",
    titleKey: "credIsoTitle",
    detailKey: "credIsoDetail",
  },
  {
    kind: "community",
    issuer: "CEN-CENELEC JTC 21",
    titleKey: "credCenTitle",
    detailKey: "credCenDetail",
  },
];
