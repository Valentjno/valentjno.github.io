import { en } from "./en";
import { it } from "./it";

export type Lang = "en" | "it";
export const ui: Record<Lang, typeof en> = { en, it };
