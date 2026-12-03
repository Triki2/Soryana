import { MenuCategory, MenuItem } from '../models/content.models';
import { IMAGES } from './images';

/**
 * ============================================================
 *  CARTE DE SORYANA (prix en DT) — FR / AR / EN
 * ============================================================
 * Toutes les catégories : prix vérifiés sur la carte papier du restaurant (octobre 2026).
 *
 * Chaque plat : [prix, photo, [nom FR, AR, EN], [description FR, AR, EN]].
 * - Prix simple : `16` · prix par taille (S / M / L) : `[15, 28, 52]`.
 * - Photo : nom du fichier dans `public/images/menu/` (sans « .jpg » ; préciser « .webp » pour une photo WebP).
 */
type T = [fr: string, ar: string, en: string];
type Row = [price: number | number[], photo: string, name: T, description: T];

const l = ([fr, ar, en]: T) => ({ fr, ar, en });

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'entrees', label: l(['Entrées', 'المقبلات', 'Starters']), cover: IMAGES.coverEntrees },
  { id: 'salades', label: l(['Salades', 'السلطات', 'Salads']), cover: IMAGES.coverSalades },
  {
    id: 'fatayer',
    label: l(['Fatayer', 'فطائر', 'Fatayer']),
    note: l(['Bouchées salées', 'معجنات صغيرة مالحة', 'Savoury bites']),
    cover: IMAGES.coverFatayer,
  },
  {
    id: 'moajanat',
    label: l(['Moajanat', 'معجنات شرقية', 'Moajanat']),
    note: l(['Pâtisseries orientales salées', 'معجنات مخبوزة في الفرن', 'Oven-baked oriental pastries']),
    cover: IMAGES.coverMoajanat,
  },
  { id: 'sandwichs', label: l(['Sandwich', 'السندويش', 'Sandwiches']), cover: IMAGES.coverSandwichs },
  {
    id: 'arabi',
    label: l(['Sandwich arabi', 'سندويش عربي', 'Arabi sandwich']),
    note: l(['Chawarma roulé et coupé, à la syrienne', 'شاورما ملفوفة ومقطّعة على الطريقة السورية', 'Rolled and sliced shawarma, Syrian style']),
    cover: IMAGES.coverArabi,
  },
  {
    id: 'plats',
    label: l(['Plats', 'الوجبات', 'Mains']),
    note: l(['Servis avec salade, riz et frites', 'تُقدَّم مع السلطة والأرز والبطاطا', 'Served with salad, rice and fries']),
    cover: IMAGES.coverPlats,
  },
  { id: 'speciaux', label: l(['Plats spéciaux', 'أطباق خاصة', 'Specials']), cover: IMAGES.coverSpeciaux },
  { id: 'enfants', label: l(['Menu enfants', 'وجبة أطفال', 'Kids menu']), cover: IMAGES.coverEnfants },
  {
    id: 'konafa',
    label: l(['Konafa', 'الكنافة', 'Kunafa']),
    note: l(['Tailles S / M / L', 'الأحجام: صغير / وسط / كبير', 'Sizes S / M / L']),
    cover: IMAGES.coverKonafa,
  },
  { id: 'patisseries', label: l(['Pâtisseries arabes', 'الحلويات الفاخرة', 'Arabic sweets']), cover: IMAGES.coverPatisseries },
  { id: 'boissons', label: l(['Boissons', 'المشروبات', 'Drinks']), cover: IMAGES.coverBoissons },
];

/**
 * Version des photos du menu : à augmenter quand on remplace une photo sous le même nom,
 * pour que les navigateurs ne gardent pas l'ancienne en cache (les images sont gardées 7 jours).
 */
const PHOTO_VERSION = 2;

const items = (category: MenuItem['category'], rows: Row[]): MenuItem[] =>
  rows.map(([price, photo, name, description]) => ({
    category,
    price,
    name: l(name),
    description: l(description),
    image: { src: `images/menu/${photo.includes('.') ? photo : `${photo}.jpg`}?v=${PHOTO_VERSION}`, alt: l(name) },
  }));

export const MENU_ITEMS: MenuItem[] = [
  ...items('entrees', [
    [20, 'mazza', ['Mazza', 'مازا', 'Mezze'], ['Assortiment de mezzés froids à partager.', 'تشكيلة من المقبلات الباردة للمشاركة.', 'A selection of cold mezze to share.']],
    [10, 'puree-aubergine', ['Purée d’aubergine', 'متبّل باذنجان', 'Moutabal'], ['Aubergine fumée, tahini, citron et grenade.', 'باذنجان مشوي بالطحينة والليمون والرمان.', 'Smoky aubergine, tahini, lemon and pomegranate.']],
    [10, 'homos', ['Homos', 'حمّص', 'Hummus'], ['Pois chiches, tahini et huile d’olive.', 'حمّص بالطحينة وزيت الزيتون.', 'Chickpeas, tahini and olive oil.']],
    [10, 'baba-ghanouj.webp', ['Baba Ghanouj', 'بابا غنوج', 'Baba ghanoush'], ['Caviar d’aubergine grillée aux légumes.', 'باذنجان مشوي مع الخضار.', 'Grilled aubergine with vegetables.']],
    [10, 'ailerons.webp', ['Ailerons de poulet', 'جوانح دجاج', 'Chicken wings'], ['Ailerons marinés et grillés.', 'أجنحة متبّلة ومشوية.', 'Marinated grilled wings.']],
    [16, 'homos-poulet.webp', ['Homos poulet', 'حمّص دجاج', 'Hummus with chicken'], ['Homos crémeux garni de poulet émincé.', 'حمّص كريمي مع قطع الدجاج.', 'Creamy hummus topped with sliced chicken.']],
    [18, 'homos-viande', ['Homos viande', 'حمّص لحم', 'Hummus with meat'], ['Homos garni de viande sautée et pignons.', 'حمّص مع لحمة مقلية وصنوبر.', 'Hummus topped with sautéed meat and pine nuts.']],
    [10, 'soupe-lentilles', ['Soupe aux lentilles', 'شوربة عدس', 'Lentil soup'], ['Velouté de lentilles corail, citron et croûtons.', 'شوربة عدس أحمر بالليمون والخبز المحمّص.', 'Red lentil soup with lemon and croutons.']],
    [12, 'falafel', ['Falafel (6 pièces)', 'فلافل (6 قطع)', 'Falafel (6 pieces)'], ['Croquettes de pois chiches, sauce tahini.', 'أقراص حمّص مقرمشة مع الطحينة.', 'Crispy chickpea fritters with tahini.']],
    [14, 'warak', ['Feuilles de vigne farcies (6 p.)', 'ورق عنب (6 قطع)', 'Vine leaf rolls (6 pcs)'], ['Feuilles de vigne roulées, farce au riz et aux herbes.', 'ورق عنب محشي بالأرز والأعشاب.', 'Vine leaves rolled with rice and herbs.']],
  ]),
  ...items('salades', [
    [15, 'salade-verte.webp', ['Salade verte', 'سلطة خضرة', 'Green salad'], ['Laitue, crudités de saison et vinaigrette.', 'خس وخضار موسمية مع صلصة خفيفة.', 'Lettuce, seasonal vegetables and dressing.']],
    [16, 'tabboula', ['Tabboula', 'تبولة', 'Tabbouleh'], ['Persil, boulgour, tomate, menthe et citron.', 'بقدونس وبرغل وبندورة ونعناع وليمون.', 'Parsley, bulgur, tomato, mint and lemon.']],
    [17, 'fatouch', ['Fatouch', 'فتوش', 'Fattoush'], ['Crudités, pain grillé, sumac et grenade.', 'خضار وخبز محمّص وسماق ورمان.', 'Vegetables, toasted bread, sumac and pomegranate.']],
    [18, 'roquette', ['Salade roquette', 'سلطة جرجير', 'Rocket salad'], ['Roquette et tomates cerises.', 'جرجير وبندورة كرزية.', 'Rocket and cherry tomatoes.']],
  ]),
  ...items('fatayer', [
    [2.5, 'fatayer-soryana', ['Fatayer Soryana', 'فطاير سوريانا', 'Soryana fatayer'], ['Petit chausson maison, 4 choix : fromage / épinards / fromage, olive, carotte / viande hachée.', 'فطيرة البيت، 4 أنواع: جبنة / سبانخ / جبنة وزيتون وجزر / لحمة مفرومة.', 'House pastry, 4 choices: cheese / spinach / cheese, olive, carrot / minced meat.']],
    [2.5, 'msakhan.webp', ['Roll poulet Msakhan', 'رول دجاج مسخّن', 'Msakhan chicken roll'], ['Roulé croustillant au poulet, oignon et sumac.', 'رول مقرمش بالدجاج والبصل والسماق.', 'Crispy roll with chicken, onion and sumac.']],
    [2.5, 'sambousek-fromage.webp', ['Sambousek fromage', 'سمبوسك جبنة', 'Cheese sambousek'], ['Chausson doré au fromage.', 'سمبوسك ذهبي بالجبنة.', 'Golden cheese turnover.']],
    [2.5, 'sambousek-viande.webp', ['Sambousek viande', 'سمبوسك لحمة', 'Meat sambousek'], ['Chausson doré à la viande hachée.', 'سمبوسك ذهبي باللحمة المفرومة.', 'Golden minced-meat turnover.']],
    [5, 'kebba.webp', ['Kebba', 'كبّة', 'Kibbeh'], ['Boulgour et viande, farce aux oignons.', 'برغل ولحمة محشوة بالبصل.', 'Bulgur and meat with an onion filling.']],
    [1, 'fatayer-falafel', ['Falafel', 'فلافل', 'Falafel'], ['Boulette de pois chiches croustillante, à la pièce.', 'قرص فلافل مقرمش، بالقطعة.', 'Crispy chickpea fritter, per piece.']],
  ]),
  ...items('moajanat', [
    [10, 'safiha-fromage', ['Safiha fromage', 'صفيحة جبنة', 'Cheese sfiha'], ['Pâte fine au fromage fondant.', 'عجينة رقيقة بالجبنة الذائبة.', 'Thin dough with melted cheese.']],
    [12, 'safiha-viande.webp', ['Safiha viande', 'صفيحة لحمة', 'Meat sfiha'], ['Pâte fine à la viande hachée épicée.', 'عجينة رقيقة باللحمة المتبّلة.', 'Thin dough with spiced minced meat.']],
    [10, 'manakish-zaatar', ['Manakish zaatar', 'مناقيش زعتر', 'Zaatar manakish'], ['Galette au zaatar et huile d’olive.', 'منقوشة بالزعتر وزيت الزيتون.', 'Flatbread with zaatar and olive oil.']],
    [14, 'fatayer-sejk', ['Fatayer Sejk', 'فطاير سجق', 'Sujuk fatayer'], ['Pain garni de saucisse épicée (sejouk).', 'عجينة بالسجق الحار.', 'Bread topped with spicy sujuk sausage.']],
    [16, 'fatayer-tochka', ['Fatayer Tochka', 'فطاير توشكا', 'Tochka fatayer'], ['Viande hachée et fromage fondant.', 'لحمة مفرومة وجبنة ذائبة.', 'Minced meat and melted cheese.']],
    [15, 'fatayer-poulet.webp', ['Fatayer poulet fromage', 'فطاير دجاج بالجبنة', 'Chicken & cheese fatayer'], ['Poulet émincé et fromage gratiné.', 'دجاج وجبنة مذوّبة بالفرن.', 'Sliced chicken with baked cheese.']],
    [17, 'fatayer-viande', ['Fatayer viande fromage', 'فطاير لحم بالجبنة', 'Meat & cheese fatayer'], ['Viande hachée et fromage gratiné.', 'لحمة مفرومة وجبنة مذوّبة بالفرن.', 'Minced meat with baked cheese.']],
    [20, 'fatayer-mixte.webp', ['Fatayer mixte', 'فطاير مشكّلة', 'Mixed fatayer'], ['Assortiment de nos fatayer.', 'تشكيلة من فطائرنا.', 'An assortment of our fatayer.']],
    [12, 'manakish-fromage', ['Zaatar Manakeesh au fromage', 'مناقيش زعتر بالجبنة', 'Zaatar & cheese manakish'], ['Galette zaatar et fromage fondu.', 'زعتر وجبنة ذائبة.', 'Zaatar flatbread with melted cheese.']],
  ]),
  ...items('sandwichs', [
    [15, 'sw-chawarma-poulet', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Chawarma poulet, sauces, légumes et frites.', 'شاورما دجاج، صلصات، خضار وبطاطا مقلية.', 'Chicken shawarma, sauces, vegetables and fries.']],
    [18, 'sw-chawarma-viande', ['Chawarma viande', 'شاورما لحم', 'Meat shawarma'], ['Chawarma viande, sauces, légumes et frites.', 'شاورما لحم، صلصات، خضار وبطاطا مقلية.', 'Meat shawarma, sauces, vegetables and fries.']],
    [16, 'sw-taouk', ['Chich taouk', 'شيش طاووق', 'Shish tawook'], ['Chich taouk (poulet), sauces, légumes et frites.', 'شيش طاووق، صلصات، خضار وبطاطا مقلية.', 'Shish tawook (chicken), sauces, vegetables and fries.']],
    [15, 'sw-kabab-viande', ['Kabab viande', 'كباب لحم', 'Meat kebab'], ['Kabab viande, sauces, légumes et frites.', 'كباب لحم، صلصات، خضار وبطاطا مقلية.', 'Meat kebab, sauces, vegetables and fries.']],
    [15, 'sw-kabab-poulet', ['Kabab poulet', 'كباب دجاج', 'Chicken kebab'], ['Kabab poulet, sauces, légumes et frites.', 'كباب دجاج، صلصات، خضار وبطاطا مقلية.', 'Chicken kebab, sauces, vegetables and fries.']],
    [16, 'sw-crispy', ['Crispy', 'كريسبي', 'Crispy chicken'], ['Poulet crispy, sauces, légumes et frites.', 'دجاج كريسبي، صلصات، خضار وبطاطا مقلية.', 'Crispy chicken, sauces, vegetables and fries.']],
    [14, 'sw-falafel', ['Falafel', 'فلافل', 'Falafel'], ['Falafel, sauces, légumes et frites.', 'فلافل، صلصات، خضار وبطاطا مقلية.', 'Falafel, sauces, vegetables and fries.']],
    [22, 'sw-tika', ['Tika', 'تيكا', 'Tikka'], ['Tika viande, sauces, légumes et frites.', 'تيكا لحم، صلصات، خضار وبطاطا مقلية.', 'Meat tikka, sauces, vegetables and fries.']],
  ]),
  ...items('arabi', [
    [22, 'arabi-poulet', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Roulé, coupé et grillé, servi avec frites et toum.', 'ملفوفة ومقطّعة مع البطاطا والثومية.', 'Rolled, sliced and toasted, with fries and garlic sauce.']],
    [26, 'arabi-viande.webp', ['Chawarma viande', 'شاورما لحم', 'Meat shawarma'], ['Roulé, coupé et grillé, servi avec frites et tahini.', 'ملفوفة ومقطّعة مع البطاطا والطحينة.', 'Rolled, sliced and toasted, with fries and tahini.']],
  ]),
  ...items('plats', [
    [36, 'chawarma-viande.webp', ['Chawarma à la viande', 'شاورما لحم', 'Meat shawarma'], ['Chawarma viande, riz, salade et frites.', 'شاورما لحم، رز، سلطة وبطاطا مقلية.', 'Meat shawarma, rice, salad and fries.']],
    [22, 'cuisse.webp', ['Cuisse de poulet désossée', 'فخذ دجاج مسحّب', 'Boneless chicken leg'], ['1 cuisse de poulet désossée, riz, salade et frites.', '1 فخذ دجاج مسحّب، رز، سلطة وبطاطا مقلية.', '1 boneless chicken leg, rice, salad and fries.']],
    [25, 'demi-poulet', ['1/2 Poulet (grillé)', 'نصف دجاج مشوي على الفحم', 'Half chicken (grilled)'], ['1/2 poulet grillé au charbon, riz, salade et frites.', 'نصف دجاج مشوي على الفحم، رز، سلطة وبطاطا مقلية.', 'Charcoal-grilled half chicken, rice, salad and fries.']],
    [20, 'cuisse-grill', ['Cuisse de poulet (grillé)', 'فخذ دجاج مشوي', 'Chicken leg (grilled)'], ['1 cuisse de poulet grillée, riz, salade et frites.', '1 فخذ دجاج مشوي، رز، سلطة وبطاطا مقلية.', '1 grilled chicken leg, rice, salad and fries.']],
    [30, 'chawarma-poulet.webp', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Chawarma poulet, riz, salade et frites.', 'شاورما دجاج، رز، سلطة وبطاطا مقلية.', 'Chicken shawarma, rice, salad and fries.']],
    [32, 'taouk', ['Chich Taouk', 'شيش طاووق', 'Shish tawook'], ['2 brochettes chich taouk, riz, salade et frites.', '2 سيخ شيش طاووق، رز، سلطة وبطاطا مقلية.', '2 shish tawook skewers, rice, salad and fries.']],
    [34, 'kabab-viande', ['Kabab viande', 'كباب لحم', 'Meat kebab'], ['3 kabab viande, riz, salade et frites.', '3 كباب لحم، رز، سلطة وبطاطا مقلية.', '3 meat kebabs, rice, salad and fries.']],
    [34, 'kabab-halabi', ['Kabab Halabi', 'كباب حلبي', 'Aleppo kebab'], ['3 kabab halabi, riz, salade et frites.', '3 كباب حلبي، رز، سلطة وبطاطا مقلية.', '3 Aleppo kebabs, rice, salad and fries.']],
    [28, 'kabab-poulet.webp', ['Kabab poulet', 'كباب دجاج', 'Chicken kebab'], ['3 kabab poulet, riz, salade et frites.', '3 كباب دجاج، رز، سلطة وبطاطا مقلية.', '3 chicken kebabs, rice, salad and fries.']],
    [45, 'tikka.webp', ['Tikka viande grillé', 'تيكا لحم مشوي', 'Grilled meat tikka'], ['2 brochettes filet de bœuf grillées, riz, salade et frites.', '2 سيخ فيليه بقر مشوي، رز، سلطة وبطاطا مقلية.', '2 grilled beef fillet skewers, rice, salad and fries.']],
    [35, 'majouka-viande', ['Majouka viande', 'معجوقة لحم', 'Meat majouka'], ['Viande hachée de bœuf farcie de fromage, riz, salade et frites.', 'لحم بقر مفروم محشو بالجبنة، رز، سلطة وبطاطا مقلية.', 'Minced beef stuffed with cheese, rice, salad and fries.']],
    [35, 'chich-kabab.webp', ['Chich & Kabab', 'شيش وكباب', 'Shish & kebab'], ['2 brochettes chich taouk et 1 kabab viande, riz, salade et frites.', '2 سيخ شيش طاووق و1 كباب لحم، رز، سلطة وبطاطا مقلية.', '2 shish tawook skewers and 1 meat kebab, rice, salad and fries.']],
    [30, 'crispy.webp', ['Crispy poulet', 'كريسبي دجاج', 'Crispy chicken'], ['Poulet crispy, riz, salade et frites.', 'دجاج كريسبي، رز، سلطة وبطاطا مقلية.', 'Crispy chicken, rice, salad and fries.']],
    [30, 'majouka-poulet', ['Majouka poulet', 'معجوقة دجاج', 'Chicken majouka'], ['Poulet haché farci de fromage, riz, salade et frites.', 'دجاج مفروم محشو بالجبنة، رز، سلطة وبطاطا مقلية.', 'Minced chicken stuffed with cheese, rice, salad and fries.']],
    [44, 'cotelette', ['Côtelette de mouton', 'كتلات علوش', 'Lamb chops'], ['Côtelettes de mouton, riz, salade et frites.', 'كتلات علوش، رز، سلطة وبطاطا مقلية.', 'Lamb chops, rice, salad and fries.']],
  ]),
  ...items('speciaux', [
    [38, 'kabab-mixte.webp', ['Kabab mixte', 'وجبة كباب مشكّل', 'Mixed kebab'], ['1 kabab viande, 1 kabab halabi, 1 kabab poulet, riz, salade et frites.', 'كباب لحم، كباب حلبي، كباب دجاج، رز، سلطة وبطاطا مقلية.', '1 meat kebab, 1 Aleppo kebab, 1 chicken kebab, rice, salad and fries.']],
    [38, 'kabab-royal', ['Kabab Royal', 'وجبة كباب رويال', 'Royal kebab'], ['3 kabab viande aux fruits secs, riz, salade et frites.', '3 كباب لحم بالمكسرات، رز، سلطة وبطاطا مقلية.', '3 meat kebabs with dried fruits and nuts, rice, salad and fries.']],
    [36, 'chawarma-mixte', ['Chawarma mixte', 'وجبة شاورما ميكس', 'Mixed shawarma'], ['Chawarma poulet et viande, riz, salade et frites.', 'شاورما دجاج ولحم، رز، سلطة وبطاطا مقلية.', 'Chicken and meat shawarma, rice, salad and fries.']],
    [38, 'poulet-mixte.webp', ['Poulet mixte', 'وجبة دجاج مشكّل', 'Mixed chicken'], ['1 brochette chich taouk, 1 kabab poulet et chawarma poulet, riz, salade et frites.', 'سيخ شيش طاووق، كباب دجاج وشاورما دجاج، رز، سلطة وبطاطا مقلية.', '1 shish taouk skewer, 1 chicken kebab and chicken shawarma, rice, salad and fries.']],
    [42, 'viandes-mixte.webp', ['Viandes mixte', 'وجبة لحم مشكّل', 'Mixed meats'], ['1 kabab viande, 1 brochette tikka et chawarma viande, riz, salade et frites.', 'كباب لحم، سيخ تيكا وشاورما لحم، رز، سلطة وبطاطا مقلية.', '1 meat kebab, 1 tikka skewer and meat shawarma, rice, salad and fries.']],
    [42, 'fakhar', ['Kabab au four (fakhar)', 'كباب بالفرن (بالفخار)', 'Oven kebab (clay pot)'], ['Kabab mijoté au four, tomate et oignon.', 'كباب مطهو في الفرن مع البندورة والبصل.', 'Oven-baked kebab with tomato and onion.']],
    [230, 'grillade-metre', ['Grillade mixte Soryana (1 m)', 'مشاوي مشكّل سوريانا (1 متر)', 'Soryana mixed grill (1 m)'], ['Pour 4 à 6 personnes. Entrées : 2 homos, 1 mtabal, 1 baba ghanouj, sauce à l’ail, harissa, salade verte, taboula, salade roquette, frites, riz, pain spécial. Suite : portion chawarma poulet, portion chawarma viande, 2 brochettes kabab viande, 2 brochettes kabab poulet, 2 brochettes kabab halabi, 2 brochettes chich, 2 brochettes tikka viande, 1/2 poulet, 2 pièces kebba, 2 pièces sambousek viande, 2 pièces sambousek fromage, 2 pièces falafel, 2 pièces mouajant Soryana. (En cas d’indisponibilité du chawarma, la portion sera remplacée par du kabab.)', 'لـ4 إلى 6 أشخاص. المقبلات: 2 حمّص، 1 متبّل، 1 بابا غنوج، صلصة الثوم، هريسة، سلطة خضراء، تبولة، سلطة جرجير، بطاطا مقلية، رز، خبز خاص. الأطباق: حصة شاورما دجاج، حصة شاورما لحم، 2 سيخ كباب لحم، 2 سيخ كباب دجاج، 2 سيخ كباب حلبي، 2 سيخ شيش، 2 سيخ تيكا لحم، نصف دجاجة، 2 قطعة كبّة، 2 سمبوسك لحمة، 2 سمبوسك جبنة، 2 فلافل، 2 معجنات سوريانا. (في حال عدم توفر الشاورما تُستبدل الحصة بالكباب.)', 'For 4 to 6 people. Starters: 2 hummus, 1 moutabal, 1 baba ghanoush, garlic sauce, harissa, green salad, tabbouleh, rocket salad, fries, rice, special bread. Mains: chicken shawarma portion, meat shawarma portion, 2 meat kebab skewers, 2 chicken kebab skewers, 2 Aleppo kebab skewers, 2 shish skewers, 2 meat tikka skewers, half chicken, 2 kibbeh, 2 meat sambousek, 2 cheese sambousek, 2 falafel, 2 Soryana pastries. (If shawarma is unavailable, the portion is replaced with kebab.)']],
    [250, 'grillade-royal', ['Grillade mixte Soryana Royal', 'مشاوي مشكّل سوريانا رويال', 'Soryana Royal mixed grill'], ['Pour 4 à 6 personnes. Entrées : 2 homos, 1 mtabal, 1 baba ghanouj, sauce à l’ail, harissa, salade verte, taboula, salade roquette, salade russe, frites, riz, pain spécial. Suite : portion chawarma poulet, portion chawarma viande, 2 brochettes kabab viande, 2 brochettes kabab poulet, 2 brochettes kabab halabi, 2 brochettes chich, 2 brochettes tikka viande, 1/2 poulet, 4 pièces côtelettes, 2 pièces kebba, 2 pièces sambousek viande, 2 pièces sambousek fromage, 2 pièces falafel, 2 pièces mouajant Soryana. (En cas d’indisponibilité du chawarma, la portion sera remplacée par du kabab.)', 'لـ4 إلى 6 أشخاص. المقبلات: 2 حمّص، 1 متبّل، 1 بابا غنوج، صلصة الثوم، هريسة، سلطة خضراء، تبولة، سلطة جرجير، سلطة روسية، بطاطا مقلية، رز، خبز خاص. الأطباق: حصة شاورما دجاج، حصة شاورما لحم، 2 سيخ كباب لحم، 2 سيخ كباب دجاج، 2 سيخ كباب حلبي، 2 سيخ شيش، 2 سيخ تيكا لحم، نصف دجاجة، 4 قطع كستليتة، 2 قطعة كبّة، 2 سمبوسك لحمة، 2 سمبوسك جبنة، 2 فلافل، 2 معجنات سوريانا. (في حال عدم توفر الشاورما تُستبدل الحصة بالكباب.)', 'For 4 to 6 people. Starters: 2 hummus, 1 moutabal, 1 baba ghanoush, garlic sauce, harissa, green salad, tabbouleh, rocket salad, Russian salad, fries, rice, special bread. Mains: chicken shawarma portion, meat shawarma portion, 2 meat kebab skewers, 2 chicken kebab skewers, 2 Aleppo kebab skewers, 2 shish skewers, 2 meat tikka skewers, half chicken, 4 lamb chops, 2 kibbeh, 2 meat sambousek, 2 cheese sambousek, 2 falafel, 2 Soryana pastries. (If shawarma is unavailable, the portion is replaced with kebab.)']],
    [130, 'grillade-demi.webp', ['Grillade 1/2 mètre', 'مشاوي نصف متر', 'Half-metre grill'], ['Pour 2 à 3 personnes. Accompagnements : riz, salade, frites, 1 pièce falafel, 1 pièce sambousek et 1 pièce fatayer. Grillades : 1 brochette kabab viande, 1 brochette kabab halabi, 1 brochette kabab poulet, 1 brochette tikka, 1 brochette chich taouk, 1 cuisse de poulet, chawarma poulet et chawarma viande.', 'لـ2 إلى 3 أشخاص. المقبلات: رز، سلطة، بطاطا مقلية، قطعة فلافل، قطعة سمبوسك وقطعة فطاير. المشاوي: سيخ كباب لحم، سيخ كباب حلبي، سيخ كباب دجاج، سيخ تيكا، سيخ شيش طاووق، فخذ دجاج، شاورما دجاج وشاورما لحم.', 'For 2 to 3 people. Sides: rice, salad, fries, 1 falafel, 1 sambousek and 1 fatayer. Grills: 1 meat kebab skewer, 1 Aleppo kebab skewer, 1 chicken kebab skewer, 1 tikka skewer, 1 shish tawook skewer, 1 chicken leg, chicken shawarma and meat shawarma.']],
  ]),
  ...items('enfants', [
    [18, 'enfant-brochette.webp', ['Brochette de poulet avec frites', 'بروشات دجاج مع بطاطا', 'Chicken skewer with fries'], ['Brochette de poulet, frites, salades et sauces.', 'سيخ دجاج، بطاطا مقلية، سلطات وصلصات.', 'Chicken skewer, fries, salads and sauces.']],
    [18, 'enfant-crispy.webp', ['Crispy poulet frites', 'كريسبي دجاج مع بطاطا', 'Crispy chicken & fries'], ['Poulet croustillant, frites, salades et sauces.', 'دجاج مقرمش، بطاطا مقلية، سلطات وصلصات.', 'Crispy chicken, fries, salads and sauces.']],
  ]),
  ...items('konafa', [
    [[15, 28, 52], 'konafa-fromage', ['Konafa fromage et pistache', 'كنافة جبنة وفستق', 'Cheese & pistachio kunafa'], ['Fromage fondant, pistache et sirop.', 'جبنة ذائبة وفستق وقطر.', 'Melted cheese, pistachio and syrup.']],
    [[15, 28, 52], 'konafa-creme', ['Konafa crème et pistache', 'كنافة بالقشطة والفستق', 'Cream & pistachio kunafa'], ['Crème onctueuse, pistache et sirop.', 'قشطة ناعمة وفستق وقطر.', 'Smooth cream, pistachio and syrup.']],
    [[20, 35, 65], 'konafa-royal', ['Konafa Royal', 'كنافة رويال', 'Royal kunafa'], ['Généreusement garnie de pistache.', 'محشوة بسخاء ومزيّنة بالفستق.', 'Generously topped with pistachio.']],
    [[20, 38, 69], 'konafa-soryana.webp', ['Konafa Soryana', 'كنافة سوريانا', 'Soryana kunafa'], ['La recette signature de la maison.', 'وصفة البيت الخاصة.', 'The house signature recipe.']],
    [[20, 38, 69], 'konafa-osmalia', ['Osmalia Kunafa', 'كنافة عصملية', 'Osmalia kunafa'], ['Cheveux d’ange croustillants et crème.', 'شعيرية مقرمشة وقشطة.', 'Crispy shredded pastry and cream.']],
  ]),
  ...items('patisseries', [
    [12, 'baklava', ['Baklava turque', 'بقلاوة تركية', 'Turkish baklava'], ['Pâte filo, beurre et pistache.', 'عجينة فيلو بالسمن والفستق.', 'Filo pastry, butter and pistachio.']],
    [12, 'halawet-jibn', ['Halawet el Jibn', 'حلاوة الجبن', 'Halawet el jibn'], ['Roulés de fromage doux à la crème.', 'لفائف الجبن الحلوة بالقشطة.', 'Sweet cheese rolls with cream.']],
    [15, 'festakia', ['Festakia', 'فستقية', 'Festakia'], ['Douceur à la pistache.', 'حلوى بالفستق الحلبي.', 'Pistachio sweet.']],
    [12, 'madlouka', ['Madlouka', 'مدلوقة', 'Madlouka'], ['Crème de semoule, pistache et sirop.', 'كريمة سميد بالفستق والقطر.', 'Semolina cream with pistachio and syrup.']],
    [12, 'mahlaya', ['Mahalbia', 'مهلبية', 'Mahalabia'], ['Crème de lait et farine de riz parfumée, pistache.', 'مهلبية بالحليب وطحين الرز مزيّنة بالفستق.', 'Fragrant milk and rice flour pudding with pistachio.']],
    [12, 'mahaliya', ['Mahaliya', 'محلاية', 'Mahaliya'], ['Crème lactée garnie d’amandes, pistaches, pignons, noix de cajou et cerise confite.', 'محلاية بالحليب مع اللوز والفستق والصنوبر والكاجو والكرز.', 'Milk pudding topped with almonds, pistachios, pine nuts, cashews and a candied cherry.']],
  ]),
  ...items('boissons', [
    [5, 'soda', ['Soda', 'كولا', 'Soft drink'], ['Boisson gazeuse bien fraîche.', 'مشروب غازي بارد.', 'Chilled soft drink.']],
    [6, 'airan', ['Laban Airan', 'لبن عيران', 'Laban ayran'], ['Boisson au yaourt, légèrement salée.', 'مشروب لبن منعش.', 'Refreshing yoghurt drink.']],
    [8, 'citron', ['Jus de citron', 'عصير ليمون', 'Lemon juice'], ['Citron pressé, servi frais.', 'ليمون معصور طازج.', 'Freshly squeezed lemon.']],
    [8, 'fraise', ['Jus de fraise', 'عصير فراولة', 'Strawberry juice'], ['Fraises fraîches mixées.', 'فراولة طازجة.', 'Fresh blended strawberries.']],
    [5, 'eau', ['Eau 1 litre', 'ماء 1 لتر', 'Water 1 litre'], ['Eau minérale.', 'مياه معدنية.', 'Mineral water.']],
    [6, 'cafe-turc', ['Café turc', 'قهوة عربي', 'Turkish coffee'], ['Café serré, préparé à l’ancienne.', 'قهوة محضّرة على الطريقة التقليدية.', 'Strong coffee, brewed the traditional way.']],
    [6, 'cafe-capsule', ['Café capsules', 'قهوة كابسول', 'Capsule coffee'], ['Expresso en capsule.', 'إسبريسو كابسول.', 'Capsule espresso.']],
    [8, 'orange', ['Jus d’orange', 'عصير برتقال', 'Orange juice'], ['Oranges pressées.', 'برتقال معصور طازج.', 'Freshly squeezed oranges.']],
    [9, 'grenade', ['Jus de grenade', 'عصير رمان', 'Pomegranate juice'], ['Grenade pressée.', 'رمان معصور طازج.', 'Freshly pressed pomegranate.']],
  ]),
];
