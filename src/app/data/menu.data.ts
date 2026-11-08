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
 * - Photo : nom du fichier dans `public/images/menu/` (sans « .jpg »).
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

const items = (category: MenuItem['category'], rows: Row[]): MenuItem[] =>
  rows.map(([price, photo, name, description]) => ({
    category,
    price,
    name: l(name),
    description: l(description),
    image: { src: `images/menu/${photo}.jpg`, alt: l(name) },
  }));

export const MENU_ITEMS: MenuItem[] = [
  ...items('entrees', [
    [20, 'mazza', ['Mazza', 'مازا', 'Mezze'], ['Assortiment de mezzés froids à partager.', 'تشكيلة من المقبلات الباردة للمشاركة.', 'A selection of cold mezze to share.']],
    [10, 'puree-aubergine', ['Purée d’aubergine', 'متبّل باذنجان', 'Moutabal'], ['Aubergine fumée, tahini, citron et grenade.', 'باذنجان مشوي بالطحينة والليمون والرمان.', 'Smoky aubergine, tahini, lemon and pomegranate.']],
    [10, 'homos', ['Homos', 'حمّص', 'Hummus'], ['Pois chiches, tahini et huile d’olive.', 'حمّص بالطحينة وزيت الزيتون.', 'Chickpeas, tahini and olive oil.']],
    [10, 'baba-ghanouj', ['Baba Ghanouj', 'بابا غنوج', 'Baba ghanoush'], ['Caviar d’aubergine grillée aux légumes.', 'باذنجان مشوي مع الخضار.', 'Grilled aubergine with vegetables.']],
    [10, 'ailerons', ['Ailerons de poulet', 'جوانح دجاج', 'Chicken wings'], ['Ailerons marinés et grillés.', 'أجنحة متبّلة ومشوية.', 'Marinated grilled wings.']],
    [16, 'homos-poulet', ['Homos poulet', 'حمّص دجاج', 'Hummus with chicken'], ['Homos crémeux garni de poulet émincé.', 'حمّص كريمي مع قطع الدجاج.', 'Creamy hummus topped with sliced chicken.']],
    [18, 'homos-viande', ['Homos viande', 'حمّص لحم', 'Hummus with meat'], ['Homos garni de viande sautée et pignons.', 'حمّص مع لحمة مقلية وصنوبر.', 'Hummus topped with sautéed meat and pine nuts.']],
    [10, 'soupe-lentilles', ['Soupe aux lentilles', 'شوربة عدس', 'Lentil soup'], ['Velouté de lentilles corail, citron et croûtons.', 'شوربة عدس أحمر بالليمون والخبز المحمّص.', 'Red lentil soup with lemon and croutons.']],
    [12, 'falafel', ['Falafel (6 pièces)', 'فلافل (6 قطع)', 'Falafel (6 pieces)'], ['Croquettes de pois chiches, sauce tahini.', 'أقراص حمّص مقرمشة مع الطحينة.', 'Crispy chickpea fritters with tahini.']],
    [14, 'warak', ['Feuilles de vigne farcies (6 p.)', 'ورق عنب (6 قطع)', 'Vine leaf rolls (6 pcs)'], ['Feuilles de vigne roulées, farce au riz et aux herbes.', 'ورق عنب محشي بالأرز والأعشاب.', 'Vine leaves rolled with rice and herbs.']],
  ]),
  ...items('salades', [
    [15, 'salade-verte', ['Salade verte', 'سلطة خضرة', 'Green salad'], ['Laitue, crudités de saison et vinaigrette.', 'خس وخضار موسمية مع صلصة خفيفة.', 'Lettuce, seasonal vegetables and dressing.']],
    [16, 'tabboula', ['Tabboula', 'تبولة', 'Tabbouleh'], ['Persil, boulgour, tomate, menthe et citron.', 'بقدونس وبرغل وبندورة ونعناع وليمون.', 'Parsley, bulgur, tomato, mint and lemon.']],
    [17, 'fatouch', ['Fatouch', 'فتوش', 'Fattoush'], ['Crudités, pain grillé, sumac et grenade.', 'خضار وخبز محمّص وسماق ورمان.', 'Vegetables, toasted bread, sumac and pomegranate.']],
    [18, 'roquette', ['Salade roquette', 'سلطة جرجير', 'Rocket salad'], ['Roquette, tomates cerises et fruits secs.', 'جرجير وبندورة كرزية ومكسرات.', 'Rocket, cherry tomatoes and nuts.']],
  ]),
  ...items('fatayer', [
    [2.5, 'fatayer-soryana', ['Fatayer Soryana', 'فطاير سوريانا', 'Soryana fatayer'], ['Petit chausson maison à la viande.', 'فطيرة البيت باللحمة.', 'House meat pastry.']],
    [2.5, 'msakhan', ['Roll poulet Msakhan', 'رول دجاج مسخّن', 'Msakhan chicken roll'], ['Roulé croustillant au poulet, oignon et sumac.', 'رول مقرمش بالدجاج والبصل والسماق.', 'Crispy roll with chicken, onion and sumac.']],
    [2.5, 'sambousek-fromage', ['Sambousek fromage', 'سمبوسك جبنة', 'Cheese sambousek'], ['Chausson doré au fromage.', 'سمبوسك ذهبي بالجبنة.', 'Golden cheese turnover.']],
    [2.5, 'sambousek-viande', ['Sambousek viande', 'سمبوسك لحمة', 'Meat sambousek'], ['Chausson doré à la viande hachée.', 'سمبوسك ذهبي باللحمة المفرومة.', 'Golden minced-meat turnover.']],
    [5, 'kebba', ['Kebba', 'كبّة', 'Kibbeh'], ['Boulgour et viande, farce aux oignons.', 'برغل ولحمة محشوة بالبصل.', 'Bulgur and meat with an onion filling.']],
  ]),
  ...items('moajanat', [
    [10, 'safiha-fromage', ['Safiha fromage', 'صفيحة جبنة', 'Cheese sfiha'], ['Pâte fine au fromage fondant.', 'عجينة رقيقة بالجبنة الذائبة.', 'Thin dough with melted cheese.']],
    [12, 'safiha-viande', ['Safiha viande', 'صفيحة لحمة', 'Meat sfiha'], ['Pâte fine à la viande hachée épicée.', 'عجينة رقيقة باللحمة المتبّلة.', 'Thin dough with spiced minced meat.']],
    [10, 'manakish-zaatar', ['Manakish zaatar', 'مناقيش زعتر', 'Zaatar manakish'], ['Galette au zaatar et huile d’olive.', 'منقوشة بالزعتر وزيت الزيتون.', 'Flatbread with zaatar and olive oil.']],
    [14, 'fatayer-sejk', ['Fatayer Sejk', 'فطاير سجق', 'Sujuk fatayer'], ['Pain garni de saucisse épicée (sejouk).', 'عجينة بالسجق الحار.', 'Bread topped with spicy sujuk sausage.']],
    [16, 'fatayer-tochka', ['Fatayer Tochka', 'فطاير توشكا', 'Tochka fatayer'], ['Viande hachée et fromage fondant.', 'لحمة مفرومة وجبنة ذائبة.', 'Minced meat and melted cheese.']],
    [15, 'fatayer-poulet', ['Fatayer poulet fromage', 'فطاير دجاج بالجبنة', 'Chicken & cheese fatayer'], ['Poulet émincé et fromage gratiné.', 'دجاج وجبنة مذوّبة بالفرن.', 'Sliced chicken with baked cheese.']],
    [17, 'fatayer-viande', ['Fatayer viande fromage', 'فطاير لحم بالجبنة', 'Meat & cheese fatayer'], ['Viande hachée et fromage gratiné.', 'لحمة مفرومة وجبنة مذوّبة بالفرن.', 'Minced meat with baked cheese.']],
    [20, 'fatayer-mixte', ['Fatayer mixte', 'فطاير مشكّلة', 'Mixed fatayer'], ['Assortiment de nos fatayer.', 'تشكيلة من فطائرنا.', 'An assortment of our fatayer.']],
    [12, 'manakish-fromage', ['Zaatar Manakeesh au fromage', 'مناقيش زعتر بالجبنة', 'Zaatar & cheese manakish'], ['Galette zaatar et fromage fondu.', 'زعتر وجبنة ذائبة.', 'Zaatar flatbread with melted cheese.']],
  ]),
  ...items('sandwichs', [
    [15, 'sw-chawarma-poulet', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Poulet mariné, toum et cornichons, roulé dans un pain fin.', 'دجاج متبّل مع الثومية والمخلل بخبز رقيق.', 'Marinated chicken, garlic sauce and pickles in thin bread.']],
    [18, 'sw-chawarma-viande', ['Chawarma viande', 'شاورما لحم', 'Meat shawarma'], ['Viande marinée, tahini et légumes.', 'لحمة متبّلة مع الطحينة والخضار.', 'Marinated meat, tahini and vegetables.']],
    [16, 'sw-taouk', ['Chich taouk', 'شيش طاووق', 'Shish tawook'], ['Brochette de poulet à l’ail, en sandwich.', 'سيخ دجاج بالثوم في سندويش.', 'Garlic chicken skewer in a wrap.']],
    [15, 'sw-kabab-viande', ['Kabab viande', 'كباب لحم', 'Meat kebab'], ['Kabab de viande grillé, crudités.', 'كباب لحم مشوي مع الخضار.', 'Grilled meat kebab with vegetables.']],
    [15, 'sw-kabab-poulet', ['Kabab poulet', 'كباب دجاج', 'Chicken kebab'], ['Kabab de poulet grillé, crudités.', 'كباب دجاج مشوي مع الخضار.', 'Grilled chicken kebab with vegetables.']],
    [16, 'sw-crispy', ['Crispy', 'كريسبي', 'Crispy chicken'], ['Poulet pané croustillant, salade.', 'دجاج مقرمش مع الخس.', 'Crispy breaded chicken with lettuce.']],
    [14, 'sw-falafel', ['Falafel', 'فلافل', 'Falafel'], ['Falafels, crudités et sauce tahini.', 'فلافل مع الخضار والطحينة.', 'Falafel, vegetables and tahini.']],
    [22, 'sw-tika', ['Tika', 'تيكا', 'Tikka'], ['Morceaux de viande grillés, sauce maison.', 'قطع لحمة مشوية مع صلصة البيت.', 'Grilled meat pieces with house sauce.']],
  ]),
  ...items('arabi', [
    [22, 'arabi-poulet', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Roulé, coupé et grillé, servi avec frites et toum.', 'ملفوفة ومقطّعة مع البطاطا والثومية.', 'Rolled, sliced and toasted, with fries and garlic sauce.']],
    [26, 'arabi-viande', ['Chawarma viande', 'شاورما لحم', 'Meat shawarma'], ['Roulé, coupé et grillé, servi avec frites et tahini.', 'ملفوفة ومقطّعة مع البطاطا والطحينة.', 'Rolled, sliced and toasted, with fries and tahini.']],
  ]),
  ...items('plats', [
    [36, 'chawarma-viande', ['Chawarma à la viande', 'شاورما لحم', 'Meat shawarma'], ['Viande marinée, sauce tahini.', 'لحمة متبّلة مع صلصة الطحينة.', 'Marinated meat with tahini sauce.']],
    [22, 'cuisse', ['Cuisse de poulet', 'فخذ دجاج مسحّب', 'Boneless chicken leg'], ['Cuisse de poulet désossée, rôtie aux épices.', 'فخذ دجاج بدون عظم محمّر بالبهارات.', 'Boneless chicken leg roasted with spices.']],
    [25, 'demi-poulet', ['1/2 Poulet (grillé)', 'نصف دجاج مشوي على الفحم', 'Half chicken (grilled)'], ['Demi-poulet mariné, grillé au charbon.', 'نصف دجاجة متبّلة مشوية على الفحم.', 'Marinated half chicken, charcoal-grilled.']],
    [20, 'cuisse-grill', ['Cuisse de poulet (grillé)', 'فخذ دجاج مشوي على الفحم', 'Chicken leg (grilled)'], ['Cuisse de poulet marinée, grillée au charbon.', 'فخذ دجاج متبّل مشوي على الفحم.', 'Marinated chicken leg, charcoal-grilled.']],
    [30, 'chawarma-poulet', ['Chawarma poulet', 'شاورما دجاج', 'Chicken shawarma'], ['Poulet mariné, sauce à l’ail.', 'دجاج متبّل مع الثومية.', 'Marinated chicken with garlic sauce.']],
    [32, 'taouk', ['Chich Taouk', 'شيش طاووق', 'Shish tawook'], ['Brochettes de poulet à l’ail et au citron.', 'أسياخ دجاج بالثوم والليمون.', 'Chicken skewers with garlic and lemon.']],
    [34, 'kabab-viande', ['Kabab viande', 'كباب لحم', 'Meat kebab'], ['Viande hachée aux épices, grillée.', 'لحمة مفرومة بالبهارات مشوية.', 'Spiced minced meat, grilled.']],
    [34, 'kabab-halabi', ['Kabab Halabi', 'كباب حلبي', 'Aleppo kebab'], ['Kabab d’Alep, tomate et piment grillés.', 'كباب على الطريقة الحلبية مع البندورة والفليفلة.', 'Aleppo-style kebab with grilled tomato and pepper.']],
    [28, 'kabab-poulet', ['Kabab poulet', 'كباب دجاج', 'Chicken kebab'], ['Poulet haché aux herbes, grillé.', 'دجاج مفروم بالأعشاب مشوي.', 'Minced chicken with herbs, grilled.']],
    [45, 'tikka', ['Tikka viande grillé', 'تيكا لحم مشوي', 'Grilled meat tikka'], ['Morceaux de viande marinés, grillés.', 'قطع لحمة متبّلة مشوية.', 'Marinated meat pieces, grilled.']],
    [35, 'majouka-viande', ['Majouka viande', 'معجوقة لحم', 'Meat majouka'], ['Viande marinée aux épices syriennes.', 'لحمة متبّلة بالبهارات السورية.', 'Meat marinated in Syrian spices.']],
    [35, 'chich-kabab', ['Chich & Kabab', 'شيش وكباب', 'Shish & kebab'], ['Duo chich taouk et kabab viande.', 'شيش طاووق مع كباب لحم.', 'Shish tawook and meat kebab duo.']],
    [30, 'crispy', ['Crispy poulet', 'كريسبي دجاج', 'Crispy chicken'], ['Filets de poulet panés et croustillants.', 'قطع دجاج مقرمشة.', 'Crispy breaded chicken fillets.']],
    [30, 'majouka-poulet', ['Majouka poulet', 'معجوقة دجاج', 'Chicken majouka'], ['Poulet mariné aux épices syriennes.', 'دجاج متبّل بالبهارات السورية.', 'Chicken marinated in Syrian spices.']],
    [44, 'cotelette', ['Côtelette de mouton', 'كتلات علوش', 'Lamb chops'], ['Côtelettes d’agneau grillées.', 'ريش غنم مشوية.', 'Grilled lamb chops.']],
  ]),
  ...items('speciaux', [
    [38, 'kabab-mixte', ['Kabab mixte', 'وجبة كباب مشكّل', 'Mixed kebab'], ['Assortiment de kababs grillés.', 'تشكيلة كباب مشوي.', 'An assortment of grilled kebabs.']],
    [38, 'kabab-royal', ['Kabab Royal', 'وجبة كباب رويال', 'Royal kebab'], ['Kabab nappé de sauce tomate et yaourt.', 'كباب مع صلصة البندورة واللبن.', 'Kebab with tomato sauce and yoghurt.']],
    [36, 'chawarma-mixte', ['Chawarma mixte', 'وجبة شاورما ميكس', 'Mixed shawarma'], ['Chawarma poulet et viande.', 'شاورما دجاج ولحم.', 'Chicken and meat shawarma.']],
    [38, 'poulet-mixte', ['Poulet mixte', 'وجبة دجاج مشكّل', 'Mixed chicken'], ['Assortiment de poulet grillé.', 'تشكيلة دجاج مشوي.', 'An assortment of grilled chicken.']],
    [42, 'viandes-mixte', ['Viandes mixte', 'وجبة لحم مشكّل', 'Mixed meats'], ['Assortiment de viandes grillées.', 'تشكيلة لحوم مشوية.', 'An assortment of grilled meats.']],
    [42, 'fakhar', ['Kabab au four (fakhar)', 'كباب بالفرن (بالفخار)', 'Oven kebab (clay pot)'], ['Kabab mijoté au four, tomate et oignon.', 'كباب مطهو في الفرن مع البندورة والبصل.', 'Oven-baked kebab with tomato and onion.']],
    [230, 'grillade-metre', ['Grillade mixte Soryana (1 m)', 'مشاوي مشكّل سوريانا (1 متر)', 'Soryana mixed grill (1 m)'], ['Un mètre de grillades (4–6 pers.).', 'متر من المشاوي (4–6 أشخاص).', 'One metre of grills (4–6 people).']],
    [250, 'grillade-royal', ['Grillade mixte Soryana Royal', 'مشاوي مشكّل سوريانا رويال', 'Soryana Royal mixed grill'], ['Notre grillade royale, pour les grandes tablées.', 'مشاوينا الملكية للعزائم الكبيرة.', 'Our royal grill for big tables.']],
    [130, 'grillade-demi', ['Grillade 1/2 mètre', 'مشاوي نصف متر', 'Half-metre grill'], ['Grillade mixte à partager (2–3 pers.).', 'مشاوي مشكّلة للمشاركة (2–3 أشخاص).', 'Mixed grill to share (2–3 people).']],
  ]),
  ...items('enfants', [
    [18, 'enfant-brochette', ['Brochette de poulet avec frites', 'بروشات دجاج مع بطاطا', 'Chicken skewer with fries'], ['Brochette de poulet et frites.', 'سيخ دجاج مع بطاطا مقلية.', 'Chicken skewer and fries.']],
    [18, 'enfant-crispy', ['Crispy poulet frites', 'كريسبي دجاج مع بطاطا', 'Crispy chicken & fries'], ['Poulet croustillant et frites.', 'دجاج مقرمش مع بطاطا مقلية.', 'Crispy chicken and fries.']],
  ]),
  ...items('konafa', [
    [[15, 28, 52], 'konafa-fromage', ['Konafa fromage et pistache', 'كنافة جبنة وفستق', 'Cheese & pistachio kunafa'], ['Fromage fondant, pistache et sirop.', 'جبنة ذائبة وفستق وقطر.', 'Melted cheese, pistachio and syrup.']],
    [[15, 28, 52], 'konafa-creme', ['Konafa crème et pistache', 'كنافة بالقشطة والفستق', 'Cream & pistachio kunafa'], ['Crème onctueuse, pistache et sirop.', 'قشطة ناعمة وفستق وقطر.', 'Smooth cream, pistachio and syrup.']],
    [[20, 35, 65], 'konafa-royal', ['Konafa Royal', 'كنافة رويال', 'Royal kunafa'], ['Généreusement garnie de pistache.', 'محشوة بسخاء ومزيّنة بالفستق.', 'Generously topped with pistachio.']],
    [[20, 38, 69], 'konafa-soryana', ['Konafa Soryana', 'كنافة سوريانا', 'Soryana kunafa'], ['La recette signature de la maison.', 'وصفة البيت الخاصة.', 'The house signature recipe.']],
    [[20, 38, 69], 'konafa-osmalia', ['Osmalia Kunafa', 'كنافة عصملية', 'Osmalia kunafa'], ['Cheveux d’ange croustillants et crème.', 'شعيرية مقرمشة وقشطة.', 'Crispy shredded pastry and cream.']],
  ]),
  ...items('patisseries', [
    [12, 'baklava', ['Baklava turque', 'بقلاوة تركية', 'Turkish baklava'], ['Pâte filo, beurre et pistache.', 'عجينة فيلو بالسمن والفستق.', 'Filo pastry, butter and pistachio.']],
    [12, 'halawet-jibn', ['Halawet el Jibn', 'حلاوة الجبن', 'Halawet el jibn'], ['Roulés de fromage doux à la crème.', 'لفائف الجبن الحلوة بالقشطة.', 'Sweet cheese rolls with cream.']],
    [15, 'festakia', ['Festakia', 'فستقية', 'Festakia'], ['Douceur à la pistache.', 'حلوى بالفستق الحلبي.', 'Pistachio sweet.']],
    [12, 'madlouka', ['Madlouka', 'مدلوقة', 'Madlouka'], ['Crème de semoule, pistache et sirop.', 'كريمة سميد بالفستق والقطر.', 'Semolina cream with pistachio and syrup.']],
    [12, 'mahlaya', ['Mahlaya', 'محلاية', 'Mahalabia'], ['Crème de lait parfumée, pistache.', 'مهلبية بالحليب مزيّنة بالفستق.', 'Fragrant milk pudding with pistachio.']],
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
