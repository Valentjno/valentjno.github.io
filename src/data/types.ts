export interface Publication {
  title: string;
  authors: string[];
  year: number;
  venue: string;
  volume?: string;
  doi: string;
  url: string;
  tags: string[];
}

export interface Role {
  title: string;
  org: string;
  location: string;
  period: string;
  /** Key into ui[lang] holding the localized summary. */
  summaryKey: string;
  /** Provenance gate: 'public-site' = seeded from the live site for owner
   *  review; must become 'owner-confirmed' before production deploy. */
  verification: "public-site" | "owner-confirmed";
}

export interface Credential {
  kind: "education" | "certification" | "community";
  issuer: string;
  titleKey: string;
  detailKey: string;
  url?: string;
}

export interface Profile {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  researchr: string;
}
