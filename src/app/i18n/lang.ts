/** Langues du site. */
export type Lang = 'fr' | 'ar' | 'en';

/** Texte traduit dans les 3 langues. */
export type L = Record<Lang, string>;

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'ع' },
  { code: 'en', label: 'English', short: 'EN' },
];

export const isLang = (v: unknown): v is Lang => v === 'fr' || v === 'ar' || v === 'en';

/** Clé de mémorisation du choix du visiteur (aussi lue par le script de `index.html`). */
export const LANG_STORAGE_KEY = 'soryana-lang';
