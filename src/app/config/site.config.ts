import { L, Lang } from '../i18n/lang';
import { OpeningHours, SocialLink } from '../models/content.models';

interface LocationConfig {
  name: string;
  city: string;
  /** Format international, ex. '21621513333'. */
  phone: string;
  /** Lien Google Maps exact (sinon : recherche par nom et adresse). */
  mapsLink?: string;
}

export interface Location extends LocationConfig {
  telUrl: string;
  phoneDisplay: string;
  mapsUrl: string;
}

/**
 * ============================================================
 *  CONFIGURATION CENTRALE — SORYANA
 * ============================================================
 * Toutes les informations pratiques du restaurant se modifient ICI.
 *
 * Téléphone : format international, ex. '21621513333'
 * (216 = indicatif de la Tunisie). Espaces et « + » sont tolérés.
 */
export const SITE = {
  name: 'Soryana',
  descriptor: { fr: 'Restaurant syrien', ar: 'مطعم سوري', en: 'Syrian restaurant' } as L,
  tagline: {
    fr: 'Cuisine syrienne authentique au cœur de Tunis.',
    ar: 'مطبخ سوري أصيل في قلب تونس.',
    en: 'Authentic Syrian cuisine in the heart of Tunis.',
  } as L,
  country: 'Tunisie',

  /** Affiche les pastilles « contenu à confirmer » (désactivé : informations réelles). */
  demoMode: false,

  /** Numéro principal : bouton « Appeler » ET WhatsApp (sauf si `whatsapp` est renseigné). */
  phone: '21621513333' as string | null,
  /** Numéro WhatsApp distinct, si différent du téléphone. */
  whatsapp: null as string | null,
  /** Message pré-rempli à l'ouverture de WhatsApp (selon la langue du visiteur). */
  whatsappMessage: {
    fr: 'Bonjour Soryana, je souhaiterais passer une commande.',
    ar: 'مرحبا سوريانا، أريد تقديم طلبية.',
    en: 'Hello Soryana, I would like to place an order.',
  } as L,

  email: null as string | null,

  /** Adresse(s) du restaurant : rue, ville et téléphone (l'adresse reste en français dans toutes les langues). */
  locations: [
    {
      name: 'Rue de la Feuille d’Érable',
      city: 'Tunis',
      phone: '21621513333',
      mapsLink: 'https://maps.app.goo.gl/FSncq2apDurQSXn17',
    },
  ] as LocationConfig[],

  hours: [
    {
      days: { fr: 'Tous les jours', ar: 'كل يوم', en: 'Every day' },
      hours: { fr: '11h30 – 00h00', ar: 'من 11:30 إلى 00:00', en: '11:30 am – midnight' },
    },
  ] as OpeningHours[],

  socials: [
    { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/soryana.restaurant/' },
    { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Soryanarestaurant' },
    { network: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@soryana.restaurantlac2' },
  ] as SocialLink[],

  /** Crédit du concepteur du site, en bas de page. */
  credit: {
    name: 'TRIKI',
    url: 'https://www.linkedin.com/in/mohamed-ali-triki-125876202/',
  },

  /** Section « Avis » : avis Google et remarques à la direction (WhatsApp). */
  reviews: {
    /**
     * Lien de partage Google (fiche du restaurant, bouton « Écrire un avis »).
     * Idéal : le lien « Demander des avis » de Google Business Profile, qui ouvre
     * directement le formulaire d'avis (forme g.page/r/…/review).
     */
    googleUrl: 'https://share.google/tHfqjfT6CH7mYeeMU',
    /** WhatsApp de la direction (remarques et réclamations), distinct du numéro de commande. */
    feedbackWhatsapp: '21624144199',
    feedbackMessage: {
      fr: 'Bonjour, j’ai une remarque concernant mon expérience chez Soryana : ',
      ar: 'مرحبا، لدي ملاحظة حول تجربتي في مطعم سوريانا: ',
      en: 'Hello, I have some feedback about my experience at Soryana: ',
    } as L,
  },
} as const;

/* ---------- Liens dérivés (ne pas modifier) ---------- */

const digits = (value: string | null): string | null => {
  const clean = value?.replace(/\D/g, '') ?? '';
  return clean.length ? clean : null;
};

/** Numéro lisible : '21651514080' → '+216 51 514 080'. */
const formatPhone = (d: string): string =>
  `+${d.slice(0, 3)} ${d.slice(3).replace(/(\d{2})(\d{3})(\d{3})/, '$1 $2 $3')}`;

const phoneDigits = digits(SITE.phone);
const whatsappDigits = digits(SITE.whatsapp) ?? phoneDigits;

/** Lien `tel:` ou `null` si aucun numéro n'est configuré. */
export const TEL_URL: string | null = phoneDigits ? `tel:+${phoneDigits}` : null;

/**
 * Lien WhatsApp. Sans numéro configuré, ouvre WhatsApp avec le message
 * pré-rempli (le visiteur choisit le destinataire) : le bouton reste fonctionnel.
 */
export const whatsappUrl = (lang: Lang): string =>
  `https://wa.me/${whatsappDigits ?? ''}?text=${encodeURIComponent(SITE.whatsappMessage[lang])}`;

export const WHATSAPP_CONFIGURED = whatsappDigits !== null;

/** Numéro lisible (+216 12 345 678) pour l'affichage. */
export const PHONE_DISPLAY: string | null = phoneDigits ? formatPhone(phoneDigits) : null;

export const EMAIL_URL: string | null = SITE.email ? `mailto:${SITE.email}` : null;

/** Numéro de la direction, lisible (+216 24 144 199). */
export const FEEDBACK_DISPLAY = formatPhone(SITE.reviews.feedbackWhatsapp);

/** Lien WhatsApp vers la direction, avec un message de remarque pré-rempli. */
export const feedbackUrl = (lang: Lang): string =>
  `https://wa.me/${SITE.reviews.feedbackWhatsapp}?text=${encodeURIComponent(SITE.reviews.feedbackMessage[lang])}`;

/** Adresses prêtes à afficher : lien d'appel, numéro lisible et itinéraire Google Maps. */
export const LOCATIONS: Location[] = SITE.locations.map((loc) => {
  const d = digits(loc.phone) ?? '';
  return {
    ...loc,
    telUrl: `tel:+${d}`,
    phoneDisplay: formatPhone(d),
    mapsUrl:
      loc.mapsLink ??
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${SITE.name} restaurant ${loc.name} ${loc.city}`,
      )}`,
  };
});

export const VISIBLE_SOCIALS: SocialLink[] = SITE.socials.filter((s) => !!s.url);
