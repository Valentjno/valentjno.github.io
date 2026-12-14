import type { Credential } from "./types";

// No verified credential records yet (see design spec: education /
// certifications / standards roles must be owner-confirmed with issuer,
// dates and URL before publishing). Empty array => the Credentials
// section is not rendered at all.
export const credentials: Credential[] = [];
