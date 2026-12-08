import type { LandscapeId } from './landscapes';

/* =====================================================================
   PRODUCT CATALOGUE
   ---------------------------------------------------------------------
   • To change a price: edit the `price` inside `packs`.
   • To add a pack size: add another { size, price } object to `packs`.
   • To use your own photo: put it in /public/images/products/ and set
     image: '/images/products/your-photo.jpg'
     If an image fails to load, a branded illustration is shown instead.
   ===================================================================== */

export type Category = LandscapeId | 'gift';
export type Badge = 'Bestseller' | 'New' | 'Gift Favourite';

export interface Pack {
  size: string;
  price: number; // in ₹
}

export interface Product {
  id: string;
  name: string;
  tamilName: string;
  landscape: Category;
  packs: Pack[];
  description: string;
  image: string;
  imageAlt: string;
  badge?: Badge;
  /** Only for the gift box: what's inside */
  includes?: { landscape: LandscapeId; item: string }[];
}

/** Unsplash placeholder helper – swap for local paths when you have real photos */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;

export const PRODUCTS: Product[] = [
  /* ---------------------------- KURINJI ---------------------------- */
  {
    id: 'wild-forest-honey',
    name: 'Wild Forest Honey',
    tamilName: 'காட்டுத் தேன்',
    landscape: 'kurinji',
    packs: [
      { size: '250 g', price: 250 },
      { size: '500 g', price: 450 },
    ],
    description: 'Raw, unprocessed honey gathered by tribal collectors from wild hive combs in the Western Ghats.',
    image: unsplash('1587049352846-4a222e784d38'),
    imageAlt: 'Golden wild forest honey in a glass jar with a wooden dipper',
    badge: 'Bestseller',
  },
  {
    id: 'nilgiri-black-pepper',
    name: 'Nilgiri Black Pepper',
    tamilName: 'நீலகிரி மிளகு',
    landscape: 'kurinji',
    packs: [{ size: '100 g', price: 140 }],
    description: 'Bold, aromatic whole peppercorns sun-dried on the slopes of the Nilgiris.',
    image: unsplash('1599909533681-74846d4e3d20'),
    imageAlt: 'Whole black peppercorns in a small wooden bowl',
  },
  {
    id: 'hill-cardamom',
    name: 'Hill Cardamom',
    tamilName: 'மலை ஏலக்காய்',
    landscape: 'kurinji',
    packs: [{ size: '50 g', price: 180 }],
    description: 'Plump green cardamom pods with an intense, sweet fragrance – perfect for tea and payasam.',
    image: unsplash('1596040033229-a9821ebd058d'),
    imageAlt: 'Green cardamom pods and whole spices on wooden spoons',
  },
  {
    id: 'kodaikanal-filter-coffee',
    name: 'Kodaikanal Filter Coffee Powder',
    tamilName: 'கொடைக்கானல் காபி தூள்',
    landscape: 'kurinji',
    packs: [{ size: '250 g', price: 220 }],
    description: 'Hill-grown arabica, slow-roasted and blended with chicory for authentic Tamil filter kaapi.',
    image: unsplash('1447933601403-0c6688de566e'),
    imageAlt: 'Freshly roasted coffee beans',
    badge: 'Gift Favourite',
  },

  /* ----------------------------- MULLAI ---------------------------- */
  {
    id: 'foxtail-millet',
    name: 'Foxtail Millet (Thinai)',
    tamilName: 'தினை அரிசி',
    landscape: 'mullai',
    packs: [
      { size: '500 g', price: 75 },
      { size: '1 kg', price: 140 },
    ],
    description: 'Our namesake grain – light, fibre-rich and naturally gluten-free. Great for pongal and upma.',
    image: unsplash('1586201375761-83865001e31c'),
    imageAlt: 'Polished foxtail millet grains in a bowl',
    badge: 'Bestseller',
  },
  {
    id: 'millet-combo-pack',
    name: 'Millet Combo Pack',
    tamilName: 'சிறுதானிய தொகுப்பு',
    landscape: 'mullai',
    packs: [{ size: '4 × 250 g', price: 249 }],
    description: 'Saamai, Varagu, Kuthiraivali and Ragi – four traditional millets to rotate through your week.',
    image: unsplash('1574323347407-f5e1ad6d020b'),
    imageAlt: 'Assorted millets and grains in small sacks',
    badge: 'New',
  },
  {
    id: 'a2-cow-ghee',
    name: 'A2 Cow Ghee',
    tamilName: 'நாட்டு மாட்டு நெய்',
    landscape: 'mullai',
    packs: [{ size: '500 ml', price: 899 }],
    description: 'Hand-churned from curd of native-breed cows using the traditional bilona method.',
    image: unsplash('1631209121750-a9f656d34b5c'),
    imageAlt: 'Golden A2 cow ghee in a glass jar',
    badge: 'Bestseller',
  },
  {
    id: 'ragi-health-mix',
    name: 'Ragi Health Mix (Sathu Maavu)',
    tamilName: 'சத்து மாவு',
    landscape: 'mullai',
    packs: [{ size: '500 g', price: 220 }],
    description: 'Sprouted ragi blended with millets, pulses and nuts – a wholesome drink for all ages.',
    image: unsplash('1517673400267-0251440c45dc'),
    imageAlt: 'A warm bowl of ragi porridge',
  },

  /* ---------------------------- MARUTHAM --------------------------- */
  {
    id: 'mappillai-samba-rice',
    name: 'Mappillai Samba Rice',
    tamilName: 'மாப்பிள்ளை சம்பா அரிசி',
    landscape: 'marutham',
    packs: [{ size: '1 kg', price: 170 }],
    description: 'The legendary "bridegroom rice" – a red heritage variety known for strength and stamina.',
    image: unsplash('1516684732162-798a0062be99'),
    imageAlt: 'Red heritage rice grains',
  },
  {
    id: 'karuppu-kavuni-rice',
    name: 'Karuppu Kavuni (Black Rice)',
    tamilName: 'கருப்பு கவுனி அரிசி',
    landscape: 'marutham',
    packs: [{ size: '500 g', price: 120 }],
    description: 'Once reserved for Chettinad royalty – rich in antioxidants, perfect for sweet kavuni arisi.',
    image: unsplash('1536304993881-ff6e9eefa2a6'),
    imageAlt: 'Black kavuni rice grains',
  },
  {
    id: 'marachekku-gingelly-oil',
    name: 'Cold-Pressed Gingelly Oil (Marachekku)',
    tamilName: 'மரச்செக்கு நல்லெண்ணெய்',
    landscape: 'marutham',
    packs: [
      { size: '500 ml', price: 299 },
      { size: '1 L', price: 560 },
    ],
    description: 'Pressed slowly in a wooden chekku with palm jaggery – no heat, no chemicals, full flavour.',
    image: unsplash('1474979266404-7eaacbcd87c5'),
    imageAlt: 'Cold-pressed oil being poured into a glass bottle',
    badge: 'Bestseller',
  },
  {
    id: 'erode-turmeric-powder',
    name: 'Erode Turmeric Powder',
    tamilName: 'ஈரோடு மஞ்சள் தூள்',
    landscape: 'marutham',
    packs: [{ size: '200 g', price: 90 }],
    description: 'High-curcumin turmeric from Erode, sun-dried and stone-ground in small batches.',
    image: unsplash('1615485500704-8e990f9900f7'),
    imageAlt: 'Bright yellow turmeric powder with fresh turmeric roots',
  },

  /* ----------------------------- NEITHAL --------------------------- */
  {
    id: 'natural-sea-salt',
    name: 'Natural Sea Salt',
    tamilName: 'கடல் உப்பு',
    landscape: 'neithal',
    packs: [{ size: '500 g', price: 60 }],
    description: 'Unrefined, sun-evaporated salt from the Tamil coast, rich in natural minerals.',
    image: unsplash('1518110925495-5fe2fda0442c'),
    imageAlt: 'Coarse natural sea salt crystals',
  },
  {
    id: 'virgin-coconut-oil',
    name: 'Virgin Coconut Oil',
    tamilName: 'தேங்காய் எண்ணெய்',
    landscape: 'neithal',
    packs: [{ size: '500 ml', price: 349 }],
    description: 'Cold-pressed from fresh coastal coconuts – for cooking, hair and skin.',
    image: unsplash('1526947425960-945c6e72858f'),
    imageAlt: 'Virgin coconut oil in a jar beside a halved coconut',
  },
  {
    id: 'prawn-thokku',
    name: 'Prawn Thokku',
    tamilName: 'இறால் தொக்கு',
    landscape: 'neithal',
    packs: [{ size: '200 g', price: 260 }],
    description: 'Fiery fisherfolk-style prawn pickle slow-cooked in gingelly oil with home-ground masala.',
    image: unsplash('1565680018434-b513d5e5fd47'),
    imageAlt: 'Spicy prawn thokku in a bowl',
    badge: 'New',
  },
  {
    id: 'dried-fish-karuvadu',
    name: 'Dried Fish (Karuvadu)',
    tamilName: 'கருவாடு',
    landscape: 'neithal',
    packs: [{ size: '250 g', price: 299 }],
    description: 'Cleaned and sun-dried on the shores, the traditional way – ideal for karuvadu kuzhambu.',
    image: unsplash('1534766555764-ce878a5e3a2b'),
    imageAlt: 'Sun-dried fish on a woven tray',
  },

  /* ----------------------------- PAALAI ---------------------------- */
  {
    id: 'palm-jaggery-karupatti',
    name: 'Palm Jaggery (Karupatti)',
    tamilName: 'கருப்பட்டி',
    landscape: 'paalai',
    packs: [{ size: '500 g', price: 240 }],
    description: 'Pure palmyra jaggery from Thoothukudi – a mineral-rich natural sweetener for coffee and sweets.',
    image: unsplash('1610725664285-7c57e6eeac3f'),
    imageAlt: 'Dark blocks of palm jaggery',
    badge: 'Gift Favourite',
  },
  {
    id: 'palm-sugar-candy',
    name: 'Palm Sugar Candy (Panangkalkandu)',
    tamilName: 'பனங்கற்கண்டு',
    landscape: 'paalai',
    packs: [{ size: '250 g', price: 150 }],
    description: 'Crystallised palm sugar, a traditional remedy for sore throats and a cooling summer treat.',
    image: unsplash('1581441363689-1f3c3c414635'),
    imageAlt: 'Palm sugar candy crystals',
  },
  {
    id: 'nilavembu-kudineer',
    name: 'Nilavembu Kudineer Powder',
    tamilName: 'நிலவேம்பு குடிநீர் பொடி',
    landscape: 'paalai',
    packs: [{ size: '100 g', price: 85 }],
    description: 'Classic Siddha blend of nine herbs, brewed as a decoction to support immunity.',
    image: unsplash('1471193945509-9ad0617afabf'),
    imageAlt: 'Dried medicinal herbs and herbal powder',
  },
  {
    id: 'avarampoo-herbal-tea',
    name: 'Avarampoo Herbal Tea',
    tamilName: 'ஆவாரம்பூ தேநீர்',
    landscape: 'paalai',
    packs: [{ size: '100 g', price: 130 }],
    description: 'Sun-dried golden avaram flowers for a soothing, caffeine-free herbal brew.',
    image: unsplash('1544787219-7f47ccb76574'),
    imageAlt: 'A cup of golden herbal tea',
    badge: 'New',
  },

  /* ----------------------------- SPECIAL --------------------------- */
  {
    id: 'aintinai-gift-box',
    name: 'Aintinai Gift Box',
    tamilName: 'ஐந்திணை பரிசுப் பெட்டி',
    landscape: 'gift',
    packs: [{ size: '5 items', price: 999 }],
    description: 'One treasure from each of the five lands, packed in a handcrafted keepsake box.',
    image: unsplash('1549465220-1a8b9238cd48'),
    imageAlt: 'Handcrafted gift box tied with ribbon',
    badge: 'Gift Favourite',
    includes: [
      { landscape: 'kurinji', item: 'Wild Forest Honey – 250 g' },
      { landscape: 'mullai', item: 'Foxtail Millet (Thinai) – 500 g' },
      { landscape: 'marutham', item: 'Karuppu Kavuni Black Rice – 500 g' },
      { landscape: 'neithal', item: 'Natural Sea Salt – 500 g' },
      { landscape: 'paalai', item: 'Palm Jaggery (Karupatti) – 500 g' },
    ],
  },
];

export const GIFT_BOX_ID = 'aintinai-gift-box';

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const GIFT_BOX = getProduct(GIFT_BOX_ID)!;
