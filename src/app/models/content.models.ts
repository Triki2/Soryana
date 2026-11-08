import { L } from '../i18n/lang';

/** Image du site : chemin relatif à `public/`, texte alternatif, point focal facultatif. */
export interface SiteImage {
  src: string;
  alt: L;
  /** Valeur CSS `object-position` (ex. « 60% 40% ») pour maîtriser le recadrage. */
  focus?: string;
}

export interface NavLink {
  label: L;
  /** Identifiant de section (sans « # »). */
  target: string;
}

export type MenuCategoryId =
  | 'entrees'
  | 'salades'
  | 'fatayer'
  | 'moajanat'
  | 'sandwichs'
  | 'arabi'
  | 'plats'
  | 'speciaux'
  | 'enfants'
  | 'konafa'
  | 'patisseries'
  | 'boissons';

export interface MenuCategory {
  id: MenuCategoryId;
  label: L;
  /** Précision courte et facultative (ex. « Tailles S / M / L »). */
  note?: L;
  cover: SiteImage;
}

export interface MenuItem {
  name: L;
  /** Description courte (une ligne). */
  description: L;
  category: MenuCategoryId;
  image: SiteImage;
  /** Prix en dinars tunisiens ; un tableau = prix par taille (S / M / L). */
  price: number | number[];
}

export interface OpeningHours {
  days: L;
  /** `null` = horaire non communiqué. */
  hours: L | null;
}

export interface SocialLink {
  network: 'instagram' | 'facebook' | 'tiktok';
  label: string;
  /** `null` = compte non vérifié : le lien n'est pas affiché. */
  url: string | null;
}

export interface GalleryImage extends SiteImage {
  /** Format de la vignette dans la grille. */
  shape: 'tall' | 'wide' | 'square';
}
