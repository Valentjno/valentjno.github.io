import type { Publication } from "./types";

// Metadata verified against Crossref on 2026-12-14
// (DOI, authors, venue, volume, year).
export const publications: Publication[] = [
  {
    title: "AI-driven security solutions for IoMT devices: A survey",
    authors: [
      "Islam Hentous",
      "Valentino Merlino",
      "Tayeb Kenaza",
      "Saïd Mahmoudi",
      "Dario Allegra",
    ],
    year: 2026,
    venue: "Internet of Things",
    volume: "38",
    doi: "10.1016/j.iot.2026.101991",
    url: "https://doi.org/10.1016/j.iot.2026.101991",
    tags: ["IoMT", "AI security", "Survey"],
  },
  {
    title: "Energy-based approach for attack detection in IoT devices: A survey",
    authors: ["Valentino Merlino", "Dario Allegra"],
    year: 2024,
    venue: "Internet of Things",
    volume: "27",
    doi: "10.1016/j.iot.2024.101306",
    url: "https://doi.org/10.1016/j.iot.2024.101306",
    tags: ["IoT security", "Energy-based detection", "Machine learning"],
  },
];
