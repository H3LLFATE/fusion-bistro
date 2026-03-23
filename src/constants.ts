import { MenuItem, GalleryImage } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Truffle Mushroom Velouté',
    description: 'Wild forest mushrooms, black truffle oil, chive crème fraîche.',
    price: '$18',
    category: 'Starters'
  },
  {
    id: 's2',
    name: 'Ahi Tuna Tartare',
    description: 'Hand-cut tuna, avocado mousse, soy-ginger reduction, taro crisps.',
    price: '$24',
    category: 'Starters',
    isChefSpecial: true
  },
  {
    id: 's3',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced Wagyu, caper berries, parmesan shavings, truffle aioli.',
    price: '$28',
    category: 'Starters'
  },
  // Mains
  {
    id: 'm1',
    name: 'Miso-Glazed Black Cod',
    description: 'Sake-marinated cod, bok choy, ginger-infused dashi broth.',
    price: '$42',
    category: 'Mains',
    isChefSpecial: true
  },
  {
    id: 'm2',
    name: 'Pan-Seared Atlantic Salmon',
    description: 'Wasabi pea puree, roasted heirloom carrots, yuzu beurre blanc.',
    price: '$38',
    category: 'Mains'
  },
  {
    id: 'm3',
    name: 'Roasted Duck Breast',
    description: 'Honey-citrus glaze, spiced plum reduction, parsnip silk.',
    price: '$45',
    category: 'Mains'
  },
  {
    id: 'm4',
    name: 'Herb-Crusted Rack of Lamb',
    description: 'Pistachio crust, mint-pea risotto, red wine jus.',
    price: '$48',
    category: 'Mains'
  },
  // Desserts
  {
    id: 'd1',
    name: 'Matcha Crème Brûlée',
    description: 'Ceremonial grade matcha, caramelized sugar, black sesame tuile.',
    price: '$16',
    category: 'Desserts'
  },
  {
    id: 'd2',
    name: 'Valrhona Chocolate Lava Cake',
    description: 'Molten dark chocolate, Madagascar vanilla bean gelato.',
    price: '$18',
    category: 'Desserts',
    isChefSpecial: true
  },
  {
    id: 'd3',
    name: 'Yuzu Cheesecake',
    description: 'Light citrus cheesecake, graham cracker crust, raspberry coulis.',
    price: '$15',
    category: 'Desserts'
  },
  // Drinks
  {
    id: 'dr1',
    name: 'The Silk Road',
    description: 'Gin, lychee liqueur, fresh lime, lemongrass syrup, egg white.',
    price: '$20',
    category: 'Drinks'
  },
  {
    id: 'dr2',
    name: 'Kyoto Old Fashioned',
    description: 'Japanese Whisky, plum bitters, maple syrup, orange peel.',
    price: '$22',
    category: 'Drinks',
    isChefSpecial: true
  },
  {
    id: 'dr3',
    name: 'Château Margaux 2015',
    description: 'Exquisite Bordeaux with notes of blackcurrant and cedar.',
    price: '$120/glass',
    category: 'Drinks'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern Restaurant Interior',
    title: 'Ambient Dining'
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    alt: 'Exquisite Plating',
    title: 'Artistic Cuisine'
  },
  {
    url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80',
    alt: 'Signature Cocktails',
    title: 'Crafted Mixology'
  },
  {
    url: 'https://images.unsplash.com/photo-1550966842-2849a2830a28?auto=format&fit=crop&w=800&q=80',
    alt: 'Chef at Work',
    title: 'Culinary Excellence'
  },
  {
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    alt: 'Fusion Dish',
    title: 'Flavor Innovation'
  },
  {
    url: 'https://images.unsplash.com/photo-1551632432-c735e829942b?auto=format&fit=crop&w=800&q=80',
    alt: 'Elegant Table Setting',
    title: 'Luxury Setting'
  }
];

export const CONTACT_INFO = {
  address: '128 Downtown Avenue, City Center, NY 10001',
  phone: '+1 (212) 555-0198',
  email: 'concierge@fusionbistro.com',
  hours: [
    { day: 'Mon - Thu', time: '17:00 - 22:00' },
    { day: 'Fri - Sat', time: '17:00 - 00:00' },
    { day: 'Sunday', time: '12:00 - 21:00' }
  ],
  social: {
    instagram: 'https://instagram.com/fusionbistro',
    facebook: 'https://facebook.com/fusionbistro'
  }
};
