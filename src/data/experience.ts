import type { Role } from "./types";

// Seeded from the current public site (work.html) for owner review.
// verification stays 'public-site' until the owner confirms titles,
// dates and places against the CV — production deploy is gated on that.
export const experience: Role[] = [
  {
    title: "Assistant Manager AI Security",
    org: "Accenture — Responsible AI",
    location: "Málaga, Spain",
    period: "May 2025 – Present",
    summaryKey: "roleAccenture",
    verification: "public-site",
  },
  {
    title: "Senior AI Security Consultant",
    org: "DEKRA Digital & Product Solutions",
    location: "Málaga, Spain",
    period: "Nov 2023 – Mar 2025",
    summaryKey: "roleDekra",
    verification: "public-site",
  },
  {
    title: "Data Scientist",
    org: "Leonardo",
    location: "Rome, Italy",
    period: "Feb 2020 – Nov 2023",
    summaryKey: "roleLeonardo",
    verification: "public-site",
  },
];
