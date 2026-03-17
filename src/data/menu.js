// Unsplash helper — returns a tiny, low-quality thumbnail URL
const thumb = (id) =>
  `https://images.unsplash.com/photo-${id}?w=80&h=80&q=30&auto=format&fit=crop`;

// Higher-res card images for the homepage grid
const card = (id) =>
  `https://images.unsplash.com/photo-${id}?w=600&q=60&auto=format&fit=crop`;

// ─── Reusable photo IDs ───────────────────────────────────────────────────────
const PH = {
  tuna:          '1617196034183-421b4040ed20',
  tuna2:         '1534482421-64566f976cfa',
  salmon:        '1562802378-063ec186a863',
  yellowtail:    '1617196034099-87c8a2bfb7d3',
  shrimp:        '1615361200141-f45040f367be',
  scallop:       '1559410545-0bdcd187e0a6',
  roll:          '1617196034099-87c8a2bfb7d3',
  spicyRoll:     '1553621042-f6e147245754',
  crabRoll:      '1582501520082-89c28ab04e6b',
  donburi:       '1569050467447-ce54b3bbc37d',
  sashimi:       '1534482421-64566f976cfa',
  tofu:          '1546069901-d5bfd2cbfb1f',
  edamame:       '1518977676601-b53f82aba655',
  tempura:       '1612929633738-4a55f1dcd53c',
  teriyaki:      '1611143669185-af224c5e3252',
  mochi:         '1582716401301-b2407dc7563d',
  mochiIce:      '1563805042-7684c019e1cb',
  pudding:       '1488477181946-6428a0291777',
  cucumber:      '1587411768638-ec71f945bf4d',
  mushroom:      '1567620832903-9fc6debc209f',
  greens:        '1540189549336-e6e99cefac9e',
  miso:          '1547592180-85f173990554',
  ramen:         '1569050467447-ce54b3bbc37d',
  oyster:        '1559737370-3e5b4b0b0b0b',
  cod:           '1559410545-0bdcd187e0a6',
  iceCream:      '1563805042-7684c019e1cb',
  bento:         '1617196034095-b8e4cf4e23a0',
  eel:           '1617196034183-421b4040ed20',
  octopus:       '1559737370-3e5b4b0b0b0b',
  mackerel:      '1534482421-64566f976cfa',
  crab:          '1582501520082-89c28ab04e6b',
  asparagus:     '1540189549336-e6e99cefac9e',
  eggplant:      '1610348725531-843dff563e2c',
  pork:          '1611143669185-af224c5e3252',
  beef:          '1611143669185-af224c5e3252',
  chicken:       '1598514982901-43a1408bdcde',
  salad:         '1512621776951-a57ef161a520',
  udon:          '1569050467447-ce54b3bbc37d',
};

// ─── Homepage categories ──────────────────────────────────────────────────────
export const categories = [
  'All', 'Nigiri', 'Rolls', 'Sushi Set', 'Donburi', 'Appetizers', 'Desserts',
];

// ─── Homepage featured menu cards ─────────────────────────────────────────────
export const menuItems = [
  // Nigiri
  { id: 'n1', name: 'Tuna Nigiri',         category: 'Nigiri',    price: 5.99,  image: card(PH.tuna),      description: 'Premium bluefin tuna, hand-pressed over seasoned sushi rice.' },
  { id: 'n2', name: 'Fatty Tuna (Otoro)',  category: 'Nigiri',    price: 6.99,  image: card(PH.tuna2),     description: 'Silky, melt-in-your-mouth fatty tuna over warm sushi rice.' },
  { id: 'n3', name: 'Salmon Nigiri',       category: 'Nigiri',    price: 2.99,  image: card(PH.salmon),    description: 'Buttery Atlantic salmon over hand-formed sushi rice.' },
  { id: 'n4', name: 'Yellowtail Nigiri',   category: 'Nigiri',    price: 5.00,  image: card(PH.yellowtail),description: 'Silky yellowtail with clean, mild ocean flavor.' },
  { id: 'n5', name: 'Scallop Nigiri',      category: 'Nigiri',    price: 5.99,  image: card(PH.scallop),   description: 'Sweet Hokkaido scallop lightly seared and pressed over rice.' },
  { id: 'n6', name: 'Shrimp Nigiri',       category: 'Nigiri',    price: 2.99,  image: card(PH.shrimp),    description: 'Tender boiled shrimp butterflied over seasoned sushi rice.' },
  // Rolls
  { id: 'r1', name: 'Rainbow Roll',        category: 'Rolls',     price: 25.00, image: card(PH.roll),      description: 'California roll topped with an array of colorful, fresh sashimi.' },
  { id: 'r2', name: 'Dragon Roll',         category: 'Rolls',     price: 26.00, image: card(PH.roll),      description: 'Shrimp tempura inside, topped with avocado and eel sauce.' },
  { id: 'r3', name: 'Spider Roll',         category: 'Rolls',     price: 18.00, image: card(PH.crabRoll),  description: 'Soft shell crab tempura with cucumber, avocado, and tobiko.' },
  { id: 'r4', name: 'Spicy Tuna Roll',     category: 'Rolls',     price: 10.00, image: card(PH.spicyRoll), description: 'Fresh tuna with spicy mayo, cucumber, and sesame seeds.' },
  { id: 'r5', name: 'California Roll',     category: 'Rolls',     price: 14.00, image: card(PH.roll),      description: 'Imitation crab, avocado, and cucumber in a classic roll.' },
  // Sushi Sets
  { id: 's1', name: 'Tuna Zanmai',         category: 'Sushi Set', price: 45.00, image: card(PH.bento),     description: '2pc each of toro, seared o-toro, medium toro, tuna, and toro scallion.' },
  { id: 's2', name: 'Deluxe Zanmai',       category: 'Sushi Set', price: 60.00, image: card(PH.yellowtail),description: '5pc fatty tuna, seared yellowtail, medium toro, salmon egg, yellowtail squirt, eel, scallop, egg, jumbo sea eel.' },
  { id: 's3', name: "Chef's Choice Nigiri",category: 'Sushi Set', price: 18.00, image: card(PH.scallop),   description: "5-piece selection of today's finest seasonal fish, chosen by the chef." },
  // Donburi
  { id: 'd1', name: 'Tuna King Donburi',   category: 'Donburi',   price: 35.00, image: card(PH.donburi),   description: 'Three cuts of tuna — toro, medium fatty, and akami — over sushi rice.' },
  { id: 'd2', name: 'Kaisen Chirashi',     category: 'Donburi',   price: 25.00, image: card(PH.donburi),   description: 'Seasonal sashimi over a bowl of seasoned sushi rice.' },
  { id: 'd3', name: 'Tuna Donburi',        category: 'Donburi',   price: 29.00, image: card(PH.donburi),   description: 'Premium tuna sashimi over a bowl of seasoned sushi rice.' },
  // Appetizers
  { id: 'a1', name: 'Rock Shrimp Crispy', category: 'Appetizers', price: 14.00, image: card(PH.shrimp),    description: 'Crispy rock shrimp tempura tossed in creamy spicy sauce.' },
  { id: 'a2', name: 'Agedashi Tofu',      category: 'Appetizers', price: 9.00,  image: card(PH.tofu),      description: "Crispy fried tofu in Zanmai's original dashi sauce." },
  { id: 'a3', name: 'Miso Black Cod',     category: 'Appetizers', price: 22.00, image: card(PH.cod),       description: 'Broiled cod marinated overnight in sweet miso glaze.' },
  { id: 'a4', name: 'Spicy Tuna Crispy Rice', category: 'Appetizers', price: 14.00, image: card(PH.tuna),  description: 'Crispy fried rice topped with spicy tuna and jalapeño.' },
  // Desserts
  { id: 'des1', name: 'Shiogen Mochi',    category: 'Desserts',   price: 7.00,  image: card(PH.mochi),     description: 'Handmade original water jelly with powder bean daifuku & brown sugar syrup.' },
  { id: 'des2', name: 'Mochi Ice Cream',  category: 'Desserts',   price: 2.50,  image: card(PH.mochiIce),  description: 'Choice of green tea, vanilla, strawberry, or mango. Per piece.' },
  { id: 'des3', name: 'Japanese Pudding', category: 'Desserts',   price: 9.00,  image: card(PH.pudding),   description: 'Homemade Japanese-style egg custard pudding.' },
];


// ─── Full menu page data ──────────────────────────────────────────────────────
export const fullMenu = [
  {
    section: 'Nigiri Sushi',
    description: null,
    subsections: [
      {
        title: null,
        items: [
          { name: 'Tuna',               price: 5.99,  image: thumb(PH.tuna) },
          { name: 'Medium Fatty Tuna',  price: 4.99,  image: thumb(PH.tuna2) },
          { name: 'Fatty Tuna',         price: 6.99,  image: thumb(PH.tuna2) },
          { name: 'Seared Toro',        price: 6.99,  image: thumb(PH.tuna) },
          { name: 'Toro Scallion',      price: 4.99,  image: thumb(PH.tuna) },
          { name: 'Yellow Fin Tuna',    price: 2.00,  image: thumb(PH.tuna) },
          { name: 'Albacore',           price: 3.99,  image: thumb(PH.tuna2) },
          { name: 'Shrimp',             price: 2.99,  image: thumb(PH.shrimp) },
          { name: 'Egg',                price: 2.49,  image: thumb(PH.tuna) },
          { name: 'Fresh Water Eel',    price: 3.99,  image: thumb(PH.eel) },
          { name: 'Marinated Mackerel', price: 3.49,  image: thumb(PH.mackerel) },
          { name: 'Octopus',            price: 2.99,  image: thumb(PH.octopus) },
          { name: 'Red Snapper',        price: 3.99,  image: thumb(PH.tuna2) },
          { name: 'Salmon',             price: 2.99,  image: thumb(PH.salmon) },
          { name: 'Salmon Egg',         price: 5.99,  image: thumb(PH.salmon) },
          { name: 'Scallop',            price: 5.99,  image: thumb(PH.scallop) },
          { name: 'Squid',              price: 2.49,  image: thumb(PH.octopus) },
          { name: 'Red Shrimp',         price: 4.49,  image: thumb(PH.shrimp) },
          { name: 'Yellowtail',         price: 5.00,  image: thumb(PH.yellowtail) },
          { name: 'Jumbo Sea Eel',      price: 12.99, image: thumb(PH.eel) },
          { name: 'Sea Eel',            price: 2.99,  image: thumb(PH.eel) },
        ],
      },
    ],
  },

  {
    section: 'Rolls',
    description: null,
    subsections: [
      {
        title: 'Special Rolls',
        items: [
          { name: 'Tsukiji',  price: 24.00, image: thumb(PH.roll),      note: 'Seared albacore w/jalapeño on top roll' },
          { name: 'Hokkaido', price: 27.00, image: thumb(PH.roll),      note: 'Seared albacore w/California oil' },
          { name: 'Skytree',  price: 25.00, image: thumb(PH.roll),      note: 'Seared albacore w/spicy mayo roll' },
          { name: 'Crunchy',  price: 25.00, image: thumb(PH.roll) },
          { name: 'Dragon',   price: 26.00, image: thumb(PH.roll) },
          { name: 'Rainbow',  price: 25.00, image: thumb(PH.roll) },
          { name: 'Spider',   price: 18.00, image: thumb(PH.crabRoll) },
        ],
      },
      {
        title: 'Hand & Cut Rolls',
        items: [
          { name: 'Baked Crab',                  price: 9.00,  image: thumb(PH.crabRoll), priceLabel: '$9 Hand · $14 Cut' },
          { name: 'Eel Avocado',                 price: 9.00,  image: thumb(PH.eel),      priceLabel: '$9 Hand · $14 Cut' },
          { name: 'Shrimp Tempura',              price: 9.00,  image: thumb(PH.shrimp),   priceLabel: '$9 Hand · $14 Cut' },
          { name: 'Spicy Tuna',                  price: 6.00,  image: thumb(PH.spicyRoll),priceLabel: '$6 Hand · $10 Cut' },
          { name: 'Tuna (Tekka)',                price: 9.00,  image: thumb(PH.tuna),     priceLabel: '$9 Hand · $14 Cut' },
          { name: 'Yellowtail Scallion (Negi Hama)', price: 7.00, image: thumb(PH.yellowtail), priceLabel: '$7 Hand · $12 Cut' },
          { name: 'California',                  price: 10.00, image: thumb(PH.roll),     priceLabel: '$10 Hand · $14 Cut' },
          { name: 'Salmon',                      price: 6.00,  image: thumb(PH.salmon),   priceLabel: '$6 Hand · $11 Cut' },
          { name: 'Spicy Salmon',                price: 8.00,  image: thumb(PH.salmon),   priceLabel: '$8 Hand · $11 Cut' },
          { name: 'Spicy Yellowtail',            price: 10.00, image: thumb(PH.yellowtail),priceLabel: '$10 Hand · $14 Cut' },
          { name: 'Toro Scallion',               price: 12.00, image: thumb(PH.tuna),     priceLabel: '$12 Hand · $18 Cut' },
          { name: 'Salmon Skin',                 price: 7.00,  image: thumb(PH.salmon),   priceLabel: '$7 Hand · $11 Cut' },
          { name: 'Mix Vegetable',               price: 8.00,  image: thumb(PH.greens),   priceLabel: '$8 Hand · $11 Cut' },
          { name: 'Avocado',                     price: 6.00,  image: thumb(PH.greens),   priceLabel: '$6 Hand · $9 Cut' },
          { name: 'Natto',                       price: 6.00,  image: thumb(PH.roll),     priceLabel: '$6 Hand · $9 Cut' },
          { name: 'Yamagobo',                    price: 6.00,  image: thumb(PH.roll),     priceLabel: '$6 Hand · $9 Cut' },
          { name: 'Cucumber',                    price: 5.00,  image: thumb(PH.cucumber), priceLabel: '$5 Hand · $7 Cut' },
          { name: 'Cucumber & Avocado',          price: 7.00,  image: thumb(PH.cucumber), priceLabel: '$7 Hand · $9 Cut' },
          { name: 'Kanpyo',                      price: 6.00,  image: thumb(PH.roll),     priceLabel: '$6 Cut' },
        ],
      },
    ],
  },

  {
    section: 'Sushi Sets',
    description: null,
    subsections: [
      {
        title: '3 Pieces Nigiri',
        items: [
          { name: 'Blue Fin Trio',  price: 17.00, image: thumb(PH.tuna2), note: 'Tuna, medium fatty tuna, fatty tuna' },
          { name: 'Seared Trio',    price: 14.00, image: thumb(PH.tuna) },
          { name: 'Salmon Trio',    price: 9.00,  image: thumb(PH.salmon), note: 'Salmon, seared salmon, salmon belly' },
          { name: "Chef's Choice",  price: 14.00, image: thumb(PH.scallop) },
        ],
      },
      {
        title: '5 Pieces Nigiri',
        items: [
          { name: 'Blue Fin Tuna Set', price: 22.00, image: thumb(PH.tuna2), note: 'Fatty tuna, medium fatty tuna, tuna, seared o-toro, toro scallion' },
          { name: "Chef's Choice",     price: 18.00, image: thumb(PH.scallop) },
        ],
      },
      {
        title: 'Assorted Nigiri',
        items: [
          { name: 'Tuna Zanmai',   price: 45.00, image: thumb(PH.bento),     note: '2pc each of toro, seared o-toro, medium toro, tuna, toro scallion' },
          { name: 'Deluxe Zanmai', price: 60.00, image: thumb(PH.yellowtail), note: '5pc fatty tuna, seared yellowtail, medium toro, salmon egg, yellowtail squirt, eel, scallop, egg, jumbo sea eel' },
        ],
      },
    ],
  },

  {
    section: 'Teishoku',
    description: 'Teishoku dining is based on the shojin-ryori (zen temple) meal tradition. Comes with salad, rice, and miso soup.',
    subsections: [
      {
        title: null,
        items: [
          { name: 'Bento BOX',       price: 32.00, image: thumb(PH.bento),    note: 'Miso soup, sashimi, tempura, chicken teriyaki, tsukemono, black cod w/saikyo miso, lemon' },
          { name: 'Chicken Teriyaki',price: 13.00, image: thumb(PH.chicken) },
          { name: 'Sukiyaki',        price: 22.00, image: thumb(PH.beef) },
          { name: 'Grilled Salmon',  price: 18.00, image: thumb(PH.salmon) },
          { name: 'Fried Oyster',    price: 20.00, image: thumb(PH.crab) },
          { name: 'Grilled Mackerel',price: 16.00, image: thumb(PH.mackerel) },
          { name: 'Pork Cutlet',     price: 16.00, image: thumb(PH.pork) },
          { name: 'Set (House Salad, Miso Soup)', price: 7.00, image: thumb(PH.miso) },
        ],
      },
    ],
  },

  {
    section: 'Starters',
    description: null,
    subsections: [
      {
        title: null,
        items: [
          { name: 'Edamame',                          price: 5.00,  image: thumb(PH.edamame),  note: 'Boiled soybean with sea salt' },
          { name: 'Shishito Pepper',                  price: 10.00, image: thumb(PH.greens),   note: 'Flash-fried shishito peppers' },
          { name: 'Rock Shrimp Creamy Spice Sauce',   price: 14.00, image: thumb(PH.shrimp),   note: 'Crispy rock shrimp tempura with creamy spicy sauce' },
          { name: 'Spicy Tuna / Tuna Yukke Crispy Rice', price: 14.00, image: thumb(PH.tuna), note: 'Crispy rice with spicy tuna or yukke on top' },
          { name: 'Brussels Sprouts',                 price: 8.00,  image: thumb(PH.greens),   note: 'Flash-fried Brussels sprouts with sea salt' },
        ],
      },
    ],
  },

  {
    section: 'Cold Appetizers',
    description: null,
    subsections: [
      {
        title: null,
        items: [
          { name: 'Sunomono Cucumber',       price: 6.00,  image: thumb(PH.cucumber), note: 'Sliced cucumber with sweet vinegar sauce' },
          { name: 'Asparagus Goma-ae',       price: 7.00,  image: thumb(PH.asparagus),note: 'Boiled asparagus mixed with sesame ponzu sauce' },
          { name: 'Green Beans Karashi Miso',price: 7.00,  image: thumb(PH.greens),   note: 'Boiled green beans with karashi miso mayonnaise' },
          { name: 'Tuna Yukke',              price: 12.00, image: thumb(PH.tuna),     note: 'Chunked tuna sashimi arranged with soy sauce' },
        ],
      },
    ],
  },

  {
    section: 'Hot Appetizers',
    description: null,
    subsections: [
      {
        title: 'Garden',
        items: [
          { name: 'Agedashi Tofu', price: 9.00,  image: thumb(PH.tofu),     note: "Crispy fried tofu in Zanmai's original dashi sauce" },
          { name: 'Nasu Dengaku', price: 13.00,  image: thumb(PH.eggplant), note: 'Flash-fried eggplant with sweet miso' },
          { name: 'Chawanmushi',  price: 8.00,   image: thumb(PH.pudding),  note: 'Egg custard' },
        ],
      },
      {
        title: 'Sea',
        items: [
          { name: 'Asari Sake Mushi',price: 14.00, image: thumb(PH.scallop),  note: 'Steamed clams with sweet soy broth' },
          { name: 'Soft Shell Crab', price: 14.00, image: thumb(PH.crabRoll), note: 'Crispy fried soft shell crab' },
          { name: 'Miso Black Cod',  price: 22.00, image: thumb(PH.cod),      note: 'Broiled cod marinated in saikyo miso' },
          { name: 'Salmon Cheek',    price: 14.00, image: thumb(PH.salmon),   note: 'Grilled salmon cheek with sea salt' },
          { name: 'Yellowtail Cheek',price: 18.00, image: thumb(PH.yellowtail),note: 'Grilled yellowtail cheek' },
        ],
      },
      {
        title: 'Farm',
        items: [
          { name: 'Chicken Kara-age',price: 11.00, image: thumb(PH.chicken), note: 'Crispy fried marinated chicken' },
          { name: 'Beef Tofu',       price: 13.00, image: thumb(PH.beef),    note: 'Braised beef with tofu and original tsuyu sauce' },
        ],
      },
    ],
  },

  {
    section: 'Tempura',
    description: null,
    subsections: [
      {
        title: 'Assortment',
        items: [
          { name: 'Seafood Tempura',   price: 17.00, image: thumb(PH.tempura), note: '3pc shrimp, scallop, whitefish, salmon — 5pc vegetables' },
          { name: 'Vegetable Tempura', price: 9.00,  image: thumb(PH.tempura), note: 'Avocado, onion, carrot, asparagus, eggplant' },
        ],
      },
      {
        title: 'Seafood — 1 piece per order',
        items: [
          { name: 'Shrimp',    price: 4.00, image: thumb(PH.shrimp) },
          { name: 'Whitefish', price: 3.00, image: thumb(PH.tuna2) },
          { name: 'Scallop',   price: 4.00, image: thumb(PH.scallop) },
          { name: 'Salmon',    price: 3.00, image: thumb(PH.salmon) },
          { name: 'Squid',     price: 3.00, image: thumb(PH.octopus) },
        ],
      },
      {
        title: 'Vegetable — 1 piece per order',
        items: [
          { name: 'Carrot',       price: 1.98, image: thumb(PH.greens) },
          { name: 'Onion',        price: 1.98, image: thumb(PH.greens) },
          { name: 'Cauliflower',  price: 1.98, image: thumb(PH.greens) },
          { name: 'Pumpkin',      price: 1.98, image: thumb(PH.greens) },
          { name: 'Eggplant',     price: 1.98, image: thumb(PH.eggplant) },
          { name: 'Shiitake',     price: 1.98, image: thumb(PH.mushroom) },
          { name: 'Green Bean',   price: 1.98, image: thumb(PH.greens) },
          { name: 'Sweet Potato', price: 1.98, image: thumb(PH.greens) },
          { name: 'Asparagus',    price: 2.98, image: thumb(PH.asparagus) },
          { name: 'Enoki',        price: 2.98, image: thumb(PH.mushroom) },
          { name: 'Avocado',      price: 2.98, image: thumb(PH.greens) },
          { name: 'Eryngi',       price: 2.98, image: thumb(PH.mushroom) },
        ],
      },
    ],
  },

  {
    section: 'Toban — Hot Plate',
    description: 'One of Japanese traditional cookware. Cooked with original soy sauce.',
    subsections: [
      {
        title: null,
        items: [
          { name: 'Tuna',           price: 26.00, image: thumb(PH.tuna),     note: 'Diced tuna with shiitake mushroom, eggplant, bell pepper, shishito' },
          { name: 'Salmon',         price: 22.00, image: thumb(PH.salmon),   note: 'Diced salmon with shiitake mushroom, eggplant, bell pepper, shishito' },
          { name: 'Oyster',         price: 22.00, image: thumb(PH.scallop),  note: 'Oyster with shiitake mushroom, bell pepper, shishito' },
          { name: 'Tofu Steak',     price: 13.00, image: thumb(PH.tofu),     note: 'Original tofu w/light sweet ginger soy' },
          { name: 'Forest',         price: 16.00, image: thumb(PH.greens),   note: 'Broccoli, cauliflower, brussels sprouts, green bean' },
          { name: 'Mixed Mushroom', price: 18.00, image: thumb(PH.mushroom), note: 'Shiitake, enoki, eryngi, shimeji mushroom' },
        ],
      },
    ],
  },

  {
    section: 'Donburi & Sashimi',
    description: null,
    subsections: [
      {
        title: 'Donburi',
        items: [
          { name: 'Kaisen Chirashi',   price: 25.00, image: thumb(PH.donburi), note: 'Mix of tuna, salmon, yellowtail, shrimp, sea eel, ikura, egg, tobiko over sushi rice' },
          { name: 'Tuna King Donburi', price: 35.00, image: thumb(PH.donburi), note: '3pc each of toro, mixed tuna, tuna, toro butteri' },
          { name: 'Tuna Donburi',      price: 29.00, image: thumb(PH.donburi), note: 'Premium tuna sashimi over sushi rice' },
          { name: 'Zobe Donburi',      price: 26.00, image: thumb(PH.donburi), note: 'Tuna marinated with soy' },
        ],
      },
      {
        title: 'Sashimi',
        items: [
          { name: 'Tuna Trio',         price: 26.00, image: thumb(PH.tuna2),   note: 'Tuna, medium fatty tuna, fatty tuna' },
          { name: 'Mixed Assortment',  price: 26.00, image: thumb(PH.sashimi), note: '10 pieces' },
        ],
      },
    ],
  },

  {
    section: 'Others',
    description: null,
    subsections: [
      {
        title: 'Salad',
        items: [
          { name: 'House',        price: 5.00,  image: thumb(PH.salad) },
          { name: 'Seaweed',      price: 7.00,  image: thumb(PH.greens) },
          { name: 'Salmon Skin',  price: 9.00,  image: thumb(PH.salmon) },
          { name: 'Zanmai Salad', price: 19.00, image: thumb(PH.salad) },
        ],
      },
      {
        title: 'Soup & Rice',
        items: [
          { name: 'Tofu Miso',   price: 4.00, image: thumb(PH.miso) },
          { name: 'Rock Seaweed',price: 5.00, image: thumb(PH.miso) },
          { name: 'Asari',       price: 6.00, image: thumb(PH.miso) },
          { name: 'Rice',        price: 3.00, image: thumb(PH.miso) },
          { name: 'Brown Rice',  price: 5.00, image: thumb(PH.miso) },
        ],
      },
      {
        title: 'Noodles',
        items: [
          { name: 'Udon (Cold or Hot)', price: 12.00, image: thumb(PH.udon) },
          { name: 'Soba (Cold or Hot)', price: 12.00, image: thumb(PH.udon) },
        ],
      },
      {
        title: "Kid's Meal",
        items: [
          { name: "Kid's Meal with Rice Ball",  price: 10.00, image: thumb(PH.bento), note: 'Choice of chicken teriyaki, cabbage, yakult, and orange' },
          { name: "Kid's Meal with Mini Sushi", price: 12.00, image: thumb(PH.roll),  note: 'Choice of chicken teriyaki, cabbage, yakult, and orange' },
        ],
      },
    ],
  },

  {
    section: 'Desserts',
    description: null,
    subsections: [
      {
        title: null,
        items: [
          { name: 'Shiogen Mochi',     price: 7.00,  image: thumb(PH.mochi),   note: 'Handmade original water jelly with powder bean daifuku & brown sugar syrup' },
          { name: 'Japanese Pudding',  price: 9.00,  image: thumb(PH.pudding), note: 'Homemade Japanese-style egg custard' },
          { name: 'Shira Tama Mochi',  price: 7.00,  image: thumb(PH.mochi),   note: 'Homemade rice cake with strawberry/red bean/vanilla syrup' },
          { name: 'Tempura Ice Cream', price: 8.00,  image: thumb(PH.iceCream),note: 'Choice of green tea, vanilla, matcha, red bean' },
          { name: 'Mochi Ice Cream',   price: 2.50,  image: thumb(PH.mochiIce),note: 'Choice of green tea, vanilla, strawberry, mango — per piece' },
          { name: 'Ice Cream',         price: 3.50,  image: thumb(PH.iceCream),note: 'Choice of green tea, vanilla, red bean' },
        ],
      },
    ],
  },
];
