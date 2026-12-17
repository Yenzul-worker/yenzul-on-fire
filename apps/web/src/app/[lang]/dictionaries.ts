import "server-only";
import type es from "./dictionaries/es.json";

// Spanish is the "source of truth": its shape defines the type
export type Dictionary = typeof es;

const dictionaries = {
  es: () => import("./dictionaries/es.json").then((m) => m.default),
  en: () =>
    import("./dictionaries/en.json").then(
      (m) => m.default satisfies Dictionary // missing key in English = compile error
    ),
};

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries;

export const getDictionary = async (locale: Locale) => dictionaries[locale]();