import { SiteImage } from '../models/content.models';

/**
 * Registre central des images.
 * ------------------------------------------------------------
 * Photos RÉELLES de Soryana (séance photo professionnelle) : photo d'accueil (`hero-soryana-grill.jpg`),
 * grandes images de catégories (`pro-cover-*.jpg`), galerie (`gal-*.jpg`) et vignettes du menu (`menu/*.jpg`).
 * Seule exception : `cover-grillades.jpg` (menu enfants), photo d'illustration Pexels.
 * Texte alternatif : [français, arabe, anglais].
 */
const img = (file: string, [fr, ar, en]: [string, string, string], focus?: string): SiteImage => ({
  src: `images/${file}`,
  alt: { fr, ar, en },
  focus,
});

export const IMAGES = {
  logo: img('logo-soryana.webp', ['Logo Soryana restaurant', 'شعار مطعم سوريانا', 'Soryana restaurant logo']),
  hero: img('hero-soryana-grill.jpg', ['Brochettes grillées de Soryana : viande, chich taouk et kabab', 'مشاوي سوريانا: لحم وشيش طاووق وكباب', 'Soryana grilled skewers: meat, shish tawook and kebab'], '50% 50%'),

  coverEntrees: img('pro-cover-entrees.jpg', ['Falafels et homos de Soryana', 'فلافل وحمّص سوريانا', 'Soryana falafel and hummus']),
  coverSalades: img('pro-cover-salades.jpg', ['Tabboula de Soryana', 'تبولة سوريانا', 'Soryana tabbouleh']),
  coverFatayer: img('pro-cover-fatayer.jpg', ['Fatayer de Soryana', 'فطاير سوريانا', 'Soryana fatayer']),
  coverMoajanat: img('pro-cover-moajanat.jpg', ['Fatayer au fromage de Soryana', 'فطاير بالجبنة من سوريانا', 'Soryana cheese fatayer']),
  coverSandwichs: img('pro-cover-sandwichs.jpg', ['Sandwich chawarma avec frites et sauces', 'سندويش شاورما مع البطاطا والصلصات', 'Shawarma sandwich with fries and sauces']),
  coverArabi: img('pro-cover-arabi.jpg', ['Chawarma arabi de Soryana', 'شاورما عربي من سوريانا', 'Soryana arabi shawarma']),
  coverPlats: img('pro-cover-plats.jpg', ['Assiette de kabab, riz et frites', 'طبق كباب مع الأرز والبطاطا', 'Kebab plate with rice and fries']),
  coverSpeciaux: img('pro-cover-speciaux.jpg', ['Grillade mixte Soryana d’un mètre', 'مشاوي سوريانا المشكّلة بطول متر', 'Soryana one-metre mixed grill']),
  coverEnfants: img('cover-grillades.jpg', ['Brochettes de poulet servies avec des frites', 'أسياخ دجاج مع بطاطا مقلية', 'Chicken skewers served with fries']),
  coverKonafa: img('pro-cover-konafa.jpg', ['Konafa à la pistache de Soryana', 'كنافة بالفستق من سوريانا', 'Soryana pistachio kunafa']),
  coverPatisseries: img('pro-cover-patisseries.jpg', ['Pâtisseries à la pistache de Soryana', 'حلويات بالفستق من سوريانا', 'Soryana pistachio sweets']),
  coverBoissons: img('pro-cover-boissons.jpg', ['Café turc servi chez Soryana', 'قهوة عربية في سوريانا', 'Turkish coffee at Soryana']),

  /** Galerie « Soryana en images » : photos réelles du restaurant. */
  galAssiettes: img('gal-assiettes.jpg', ['Assiettes de grillades, riz et frites', 'أطباق مشاوي مع الأرز والبطاطا', 'Grill plates with rice and fries']),
  galRepas: img('gal-repas.jpg', ['Repas servi à table chez Soryana', 'وجبة على طاولة سوريانا', 'A meal served at Soryana']),
  galFestakia: img('gal-festakia.jpg', ['Festakia et café', 'فستقية مع القهوة', 'Festakia with coffee']),
  galKonafa: img('gal-konafa.jpg', ['Konafa à la pistache', 'كنافة بالفستق', 'Pistachio kunafa']),
  galPlateau: img('gal-plateau.jpg', ['Soupe aux lentilles, plateau et kebba', 'شوربة عدس وطبق مشكّل وكبّة', 'Lentil soup, platter and kibbeh']),
  galSoupe: img('gal-soupe.jpg', ['Soupe, homos, fattouch et citronnade', 'شوربة وحمّص وفتوش وليموناضة', 'Soup, hummus, fattoush and lemonade']),
  galLivraison: img('gal-livraison.jpg', ['Fatayer et grillades à emporter', 'فطائر ومشاوي سفري', 'Fatayer and grills to take away']),
  galMtabal: img('gal-mtabal.jpg', ['Mtabal à l’aubergine', 'متبّل باذنجان', 'Moutabal']),
} satisfies Record<string, SiteImage>;

/** Diaporama de l'accueil, en fondu enchaîné (la première photo s'affiche en priorité). */
export const HERO_SLIDES: SiteImage[] = [
  img('hero-lustres.jpg', ['Lustres orientaux de la salle Soryana', 'فوانيس شرقية في صالة سوريانا', 'Oriental lanterns in the Soryana dining room'], '50% 35%'),
  img('hero-table.jpg', ['Une table garnie de plats syriens chez Soryana', 'مائدة عامرة بالأطباق السورية في سوريانا', 'A table full of Syrian dishes at Soryana']),
  img('hero-cotelettes.jpg', ['Côtelettes d’agneau grillées, riz et frites', 'ريش غنم مشوية مع الرز والبطاطا', 'Grilled lamb chops with rice and fries'], '55% 70%'),
  img('hero-halawet.jpg', ['Halawet el jibn à la pistache', 'حلاوة الجبن بالفستق', 'Halawet el jibn with pistachio']),
  img('hero-konafa.jpg', ['Konafa au fromage et pistaches', 'كنافة بالجبنة والفستق', 'Cheese kunafa with pistachios']),
  img('hero-salades.jpg', ['Tabboula et salades fraîches', 'تبولة وسلطات طازجة', 'Tabbouleh and fresh salads'], '50% 65%'),
  img('hero-soupe.jpg', ['Soupe de lentilles de Soryana', 'شوربة عدس من سوريانا', 'Soryana lentil soup'], '50% 70%'),
];
