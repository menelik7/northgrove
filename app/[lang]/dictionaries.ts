import "server-only";
import type { Locale } from "./i18n-config";
import { en, type Dictionary } from "./dictionaries/en";
import { nn } from "./dictionaries/nn";

const dictionaries: Record<Locale, Dictionary> = { en, no: nn };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

export type { Dictionary };
