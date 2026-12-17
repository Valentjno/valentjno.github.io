import type { Publication } from "./types";

// Published records verified against Crossref and the owner's Google
// Scholar profile (user=lKC5HDsAAAAJ) on 2026-12-14. Under-review
// manuscripts are listed by the owner in the CV (research-programs-
// postdoc, CV_Valentino_Merlino_research_2026) with status 'under-review'
// and no DOI — they must move to 'published' only with a resolvable DOI.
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
    status: "published",
    doi: "10.1016/j.iot.2026.101991",
    url: "https://doi.org/10.1016/j.iot.2026.101991",
    tags: ["IoMT", "AI security", "Survey"],
  },
  {
    title:
      "Compromised Cellular Communications in Industry: Security Risks in RAN intelligence",
    authors: [
      "Hao Qiang Luo-Chen",
      "David Segura",
      "Valentino Merlino",
      "Carlos S. Álvarez-Merino",
      "Javier Vázquez",
      "Emil J. Khatib",
      "Jorge Wallace",
      "Raquel Barco",
    ],
    year: 2026,
    venue: "IEEE Communications Magazine",
    volume: "64",
    status: "published",
    doi: "10.1109/mcom.001.2500667",
    url: "https://doi.org/10.1109/mcom.001.2500667",
    tags: ["RAN intelligence", "Cellular security", "Adversarial ML"],
  },
  {
    title: "Energy-based approach for attack detection in IoT devices: A survey",
    authors: ["Valentino Merlino", "Dario Allegra"],
    year: 2024,
    venue: "Internet of Things",
    volume: "27",
    status: "published",
    doi: "10.1016/j.iot.2024.101306",
    url: "https://doi.org/10.1016/j.iot.2024.101306",
    tags: ["IoT security", "Energy-based detection", "Machine learning"],
  },
  {
    title:
      "Beyond Accuracy: A Deployment-Aware Evaluation of Energy-Based IoT Attack Detection",
    authors: ["Valentino Merlino", "Dario Allegra"],
    venue: "Internet of Things",
    status: "under-review",
    site: "https://beyond-accuracy.valentinomerlino.workers.dev/",
    tags: ["Energy-based detection", "Deployment-aware evaluation"],
  },
  {
    title: "Digital Twins for UAV-Enabled Urban Mobility: A Systematic Review",
    authors: [
      "Valentino Merlino",
      "L. Catania",
      "F. Guarnera",
      "S. Battiato",
      "Dario Allegra",
    ],
    venue: "IEEE Transactions on Intelligent Transportation Systems",
    status: "under-review",
    tags: ["Digital twins", "UAV", "Systematic review"],
  },
];
