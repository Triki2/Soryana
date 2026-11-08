import { L } from '../i18n/lang';
import { GalleryImage, NavLink } from '../models/content.models';
import { IMAGES } from './images';

export const NAV_LINKS: NavLink[] = [
  { label: { fr: 'Accueil', ar: 'الرئيسية', en: 'Home' }, target: 'accueil' },
  { label: { fr: 'Spécialités', ar: 'أطباقنا', en: 'Specialities' }, target: 'selection' },
  { label: { fr: 'Menu', ar: 'القائمة', en: 'Menu' }, target: 'menu' },
  { label: { fr: 'Galerie', ar: 'الصور', en: 'Gallery' }, target: 'galerie' },
  { label: { fr: 'Avis', ar: 'الآراء', en: 'Reviews' }, target: 'avis' },
  { label: { fr: 'Contact', ar: 'اتصل بنا', en: 'Contact' }, target: 'contact' },
];

/** Bandeau décoratif sous le hero : plats emblématiques de la carte. */
export const DISH_RIBBON: L[] = [
  { fr: 'Chawarma', ar: 'شاورما', en: 'Shawarma' },
  { fr: 'Homos', ar: 'حمّص', en: 'Hummus' },
  { fr: 'Konafa', ar: 'كنافة', en: 'Kunafa' },
  { fr: 'Kabab Halabi', ar: 'كباب حلبي', en: 'Aleppo kebab' },
  { fr: 'Fatouch', ar: 'فتوش', en: 'Fattoush' },
  { fr: 'Manakish', ar: 'مناقيش', en: 'Manakish' },
  { fr: 'Chich Taouk', ar: 'شيش طاووق', en: 'Shish tawook' },
  { fr: 'Baklava', ar: 'بقلاوة', en: 'Baklava' },
];

/** Photos réelles du restaurant (format portrait). */
export const GALLERY: GalleryImage[] = [
  { ...IMAGES.galAssiettes, shape: 'square' },
  { ...IMAGES.galKonafa, shape: 'square' },
  { ...IMAGES.galSoupe, shape: 'square' },
  { ...IMAGES.galFestakia, shape: 'square' },
  { ...IMAGES.galRepas, shape: 'square' },
  { ...IMAGES.galLivraison, shape: 'square' },
  { ...IMAGES.galMtabal, shape: 'square' },
  { ...IMAGES.galPlateau, shape: 'square' },
];
