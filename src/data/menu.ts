import type { Dish, DishCategory } from '../types'

export const CATEGORIES: DishCategory[] = [
  'All',
  'Burgers',
  'Wood-Fired Pizza',
  'Handmade Pasta',
  'Sides & Sweets',
  'Drinks',
]

export const MENU_DISHES: Dish[] = [
  {
    id: 'truffle-wagyu-smash',
    name: 'Truffle Wagyu Smash',
    subtitle: 'Double A4 Wagyu • Aged Cheddar • Black Truffle Aioli',
    description:
      'Lacy-edged double smashed Australian Wagyu patties seared at high heat, layered with 18-month aged cheddar, slow-caramelized shallots, baby arugula, and house black truffle aioli on a butter-toasted brioche bun.',
    category: 'Burgers',
    price: 16.5,
    image: './images/truffle-burger.jpg',
    rating: 4.9,
    reviewsCount: 342,
    prepTime: '14 min',
    calories: 690,
    tag: 'Signature',
    featured: true,
    accentColor: '#C65D3B',
    spotlightBg: '#EFE7DD',
    addons: [
      { id: 'extra-patty', name: 'Extra Wagyu Patty', price: 4.5 },
      { id: 'truffle-aioli', name: 'Side Black Truffle Aioli', price: 2.0 },
      { id: 'smoked-bacon', name: 'Crisp Beef Bacon', price: 3.0 },
    ],
  },
  {
    id: 'margherita-bufala',
    name: 'Margherita di Bufala',
    subtitle: '72h Sourdough • San Marzano DOP • Fresh Basil',
    description:
      'Naturally leavened 72-hour cold-fermented sourdough crust blistered in our 450°C oak-fired oven. Topped with crushed San Marzano tomatoes, creamy fior di latte, torn sweet basil, and cold-pressed Sicilian olive oil.',
    category: 'Wood-Fired Pizza',
    price: 18.0,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85',
    rating: 4.9,
    reviewsCount: 418,
    prepTime: '12 min',
    calories: 760,
    tag: 'Wood-Fired',
    featured: true,
    accentColor: '#3F624D',
    spotlightBg: '#E6EFE7',
    addons: [
      { id: 'burrata-center', name: 'Whole Pugliese Burrata', price: 4.5 },
      { id: 'chili-oil', name: 'Calabrian Chili Oil', price: 1.5 },
      { id: 'parmigiano', name: '36-Month Parmigiano Shavings', price: 2.5 },
    ],
  },
  {
    id: 'diavola-hot-honey',
    name: 'Diavola & Hot Honey',
    subtitle: 'Cupped Pepperoni • Wildflower Chili Honey • Fior di Latte',
    description:
      'Charred artisanal crust layered with bright tomato passata, smoky beef pepperoni cups that curl crisp in the oven, fresh oregano, and a glossy finish of fermented chili wildflower honey.',
    category: 'Wood-Fired Pizza',
    price: 20.5,
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=85',
    rating: 4.8,
    reviewsCount: 289,
    prepTime: '13 min',
    calories: 840,
    tag: 'Bestseller',
    featured: true,
    accentColor: '#B84A39',
    spotlightBg: '#F3E5E1',
    addons: [
      { id: 'extra-honey', name: 'Extra Hot Honey Drizzle', price: 1.5 },
      { id: 'ricotta-whip', name: 'Lemon Whipped Ricotta', price: 3.0 },
      { id: 'jalapeno', name: 'Pickled Fresno Chilies', price: 1.5 },
    ],
  },
  {
    id: 'yuzu-crispy-chicken',
    name: 'Yuzu Buttermilk Crunch',
    subtitle: 'Free-Range Thigh • Yuzu Kosho Slaw • Sesame Brioche',
    description:
      '24-hour buttermilk-brined free-range chicken thigh double-dredged for an airy shatter-crisp crust, glazed with citrus honey and stacked with crunchy fennel-yuzu slaw and house pickles.',
    category: 'Burgers',
    price: 14.5,
    image:
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1200&q=85',
    rating: 4.8,
    reviewsCount: 215,
    prepTime: '15 min',
    calories: 640,
    tag: 'Chef Pick',
    addons: [
      { id: 'spicy-glaze', name: 'Nashville Chili Oil Brush', price: 1.5 },
      { id: 'aged-cheddar', name: 'Melted Cheddar Slice', price: 2.0 },
    ],
  },
  {
    id: 'smoky-brioche-classic',
    name: 'Atelier Classic Smash',
    subtitle: 'Dry-Aged Beef • House Pickles • Smoked Mustard Glaze',
    description:
      'Our stripped-back homage to the quintessential cheeseburger: 30-day dry-aged chuck smash patty, American-Swiss melt, crisp dill pickles, shaved white onion, and smoked Dijon glaze.',
    category: 'Burgers',
    price: 13.5,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85',
    rating: 4.7,
    reviewsCount: 194,
    prepTime: '11 min',
    calories: 590,
    addons: [
      { id: 'double-stack', name: 'Make It Double', price: 4.0 },
      { id: 'caramel-onion', name: 'Balsamic Onions', price: 1.5 },
    ],
  },
  {
    id: 'tagliatelle-tartufo',
    name: 'Tagliatelle al Tartufo',
    subtitle: 'Fresh Egg Pasta • Cultured Butter • Umbrian Black Truffle',
    description:
      'Hand-rolled golden egg yolk tagliatelle emulsified to order with Normandy cultured butter, aged Parmigiano-Reggiano, cracked Kampot pepper, and fragrant shaved black truffle.',
    category: 'Handmade Pasta',
    price: 21.0,
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85',
    rating: 4.9,
    reviewsCount: 263,
    prepTime: '14 min',
    calories: 620,
    tag: 'Handmade',
    featured: true,
    accentColor: '#7C5D3B',
    spotlightBg: '#EFECE6',
    addons: [
      { id: 'extra-truffle', name: 'Extra Shaved Black Truffle', price: 6.0 },
      { id: 'sourdough-slice', name: 'Charred Sourdough Soldiers', price: 3.0 },
    ],
  },
  {
    id: 'roman-carbonara',
    name: 'Rigatoni Carbonara',
    subtitle: 'Pasture Egg Yolk • Pecorino Romano • Cracked Tellicherry',
    description:
      'Bronze-die artisanal rigatoni coated in a velvet emulsion of organic pasture egg yolks, sharp Pecorino Romano, crispy cured beef cheek, and freshly toasted black peppercorns.',
    category: 'Handmade Pasta',
    price: 17.5,
    image:
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=1200&q=85',
    rating: 4.8,
    reviewsCount: 178,
    prepTime: '13 min',
    calories: 680,
    addons: [
      { id: 'extra-pecorino', name: 'Extra Pecorino Snow', price: 2.0 },
      { id: 'truffle-oil', name: 'White Truffle Finish', price: 2.5 },
    ],
  },
  {
    id: 'rosemary-truffle-fries',
    name: 'Rosemary Parmigiano Fries',
    subtitle: 'Twice-Cooked Kennebec • Crispy Rosemary • Garlic Aioli',
    description:
      'Hand-cut Kennebec potatoes brined overnight and twice-fried until glassy-crisp outside and cloud-soft inside, tossed with fried rosemary needles, flaky Maldon salt, and aged cheese.',
    category: 'Sides & Sweets',
    price: 7.5,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85',
    rating: 4.8,
    reviewsCount: 312,
    prepTime: '8 min',
    calories: 410,
    tag: 'Popular Side',
    addons: [
      { id: 'truffle-dust', name: 'Black Truffle Dust', price: 2.5 },
      { id: 'smoked-ketchup', name: 'Smoked Tomato Jam', price: 1.0 },
    ],
  },
  {
    id: 'espresso-tiramisu',
    name: 'Atelier Tiramisu',
    subtitle: 'Single-Origin Espresso • Whipped Mascarpone • Valrhona Cocoa',
    description:
      'Architectural cube of house-baked savoiardi soaked in bold single-origin Ethiopian espresso, folded with feather-light mascarpone zabaglione and dusted to order with 70% Valrhona cocoa.',
    category: 'Sides & Sweets',
    price: 9.5,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=85',
    rating: 5.0,
    reviewsCount: 254,
    prepTime: '5 min',
    calories: 380,
    tag: 'House Dessert',
    addons: [
      { id: 'espresso-shot', name: 'Side Warm Espresso Pour', price: 2.0 },
    ],
  },
  {
    id: 'ceremonial-matcha-yuzu',
    name: 'Ceremonial Matcha Yuzu',
    subtitle: 'First-Harvest Uji Matcha • Sparkling Yuzu • Crystal Ice',
    description:
      'Stone-milled first-harvest Uji matcha hand-whisked to a jade micro-foam and layered delicately over chilled Japanese yuzu tonic for a crisp, aromatic palate cleanser.',
    category: 'Drinks',
    price: 6.5,
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=85',
    rating: 4.9,
    reviewsCount: 186,
    prepTime: '4 min',
    calories: 95,
    tag: 'Zero Proof',
    addons: [
      { id: 'oat-milk', name: 'Swap Tonic for Barista Oat', price: 1.0 },
    ],
  },
  {
    id: 'velvet-cold-brew',
    name: 'Smoked Vanilla Cold Brew',
    subtitle: '18h Steeped Arabica • Madagascar Vanilla • Sea Salt Cream',
    description:
      'Single-estate Indonesian Arabica slow-steeped for 18 hours, served over clear hand-cut ice and crowned with silky Madagascar vanilla bean cold foam.',
    category: 'Drinks',
    price: 6.0,
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=85',
    rating: 4.8,
    reviewsCount: 149,
    prepTime: '3 min',
    calories: 110,
    addons: [
      { id: 'double-cream', name: 'Extra Sea Salt Foam', price: 1.0 },
    ],
  },
]

export const KITCHEN_CRAFT_IMAGE =
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=85'

export const CHEF_STORY_IMAGE =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=85'

export interface ReviewItem {
  id: string
  author: string
  role: string
  dish: string
  rating: number
  text: string
}

export const REVIEWS_ROW_1: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Nadia Kusuma',
    role: 'Product Designer',
    dish: 'Truffle Wagyu Smash',
    rating: 5,
    text: 'The brioche stays light and crisp even after delivery, and the lacy wagyu sear with truffle aioli is unmatched.',
  },
  {
    id: 'r2',
    author: 'Daniel Tan',
    role: 'Creative Director',
    dish: 'Margherita di Bufala',
    rating: 5,
    text: '72-hour sourdough crust that genuinely tastes straight out of Naples. Minimalist packaging kept every slice steaming hot.',
  },
  {
    id: 'r3',
    author: 'Aulia Rahman',
    role: 'Architect',
    dish: 'Atelier Tiramisu',
    rating: 5,
    text: 'Ordered dinner for our studio sprint—the espresso tiramisu and hot honey diavola pizza disappeared in five minutes.',
  },
  {
    id: 'r4',
    author: 'Marcus Chen',
    role: 'Software Engineer',
    dish: 'Tagliatelle al Tartufo',
    rating: 5,
    text: 'Silky truffle butter sauce that never clumps. Easily my favorite late-evening comfort order of the year.',
  },
]

export const REVIEWS_ROW_2: ReviewItem[] = [
  {
    id: 'r5',
    author: 'Clara Wijaya',
    role: 'Food Stylist',
    dish: 'Ceremonial Matcha Yuzu',
    rating: 5,
    text: 'Pairing the sparkling Uji matcha yuzu with the Diavola pizza is pure magic. Balanced, bright, and zero heaviness.',
  },
  {
    id: 'r6',
    author: 'Raka Pratama',
    role: 'Frontend Lead',
    dish: 'Yuzu Buttermilk Crunch',
    rating: 5,
    text: 'The crunch on the buttermilk chicken is unreal. Plus ordering takes literally 15 seconds with zero friction.',
  },
  {
    id: 'r7',
    author: 'Elena Rostova',
    role: 'Brand Strategist',
    dish: 'Diavola & Hot Honey',
    rating: 5,
    text: 'Every detail feels intentional—from the heat-sealed kraft box to the charred bubbles along the crust.',
  },
  {
    id: 'r8',
    author: 'Kevin Santoso',
    role: 'Founder',
    dish: 'Rosemary Parmigiano Fries',
    rating: 5,
    text: 'Crisp rosemary fries with smoked tomato jam and a Truffle Smash burger—best Friday ritual in town.',
  },
]
