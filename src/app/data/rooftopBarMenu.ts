export interface DrinkItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  isPopular?: boolean;
  alcoholContent?: string;
}

export const rooftopBarMenu: DrinkItem[] = [
  // Signature Cocktails
  {
    id: 1,
    name: "Mofel Sunset",
    price: 950,
    description: "Premium vodka, passion fruit, pineapple, grenadine",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400",
    category: "Signature Cocktails",
    isPopular: true,
    alcoholContent: "18%"
  },
  {
    id: 2,
    name: "Rooftop Breeze",
    price: 900,
    description: "White rum, coconut cream, mango, lime",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400",
    category: "Signature Cocktails",
    isPopular: true,
    alcoholContent: "16%"
  },
  {
    id: 3,
    name: "Golden Meru",
    price: 1100,
    description: "Whisky, honey, lemon, ginger, gold flakes",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400",
    category: "Signature Cocktails",
    isPopular: true,
    alcoholContent: "22%"
  },
  {
    id: 4,
    name: "Tropical Paradise",
    price: 950,
    description: "Tequila, triple sec, pineapple, coconut water",
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400",
    category: "Signature Cocktails",
    alcoholContent: "19%"
  },
  {
    id: 5,
    name: "African Night",
    price: 1000,
    description: "Dark rum, amarula, coffee, vanilla",
    image: "https://images.unsplash.com/photo-1574125574897-960f82058c3e?w=400",
    category: "Signature Cocktails",
    alcoholContent: "20%"
  },

  // Classic Cocktails
  {
    id: 6,
    name: "Mojito",
    price: 750,
    description: "White rum, fresh mint, lime, sugar, soda",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400",
    category: "Classic Cocktails",
    isPopular: true,
    alcoholContent: "15%"
  },
  {
    id: 7,
    name: "Margarita",
    price: 800,
    description: "Tequila, triple sec, fresh lime juice, salt rim",
    image: "https://images.unsplash.com/photo-1438557068880-c5f474830377?w=400",
    category: "Classic Cocktails",
    isPopular: true,
    alcoholContent: "17%"
  },
  {
    id: 8,
    name: "Cosmopolitan",
    price: 850,
    description: "Vodka, triple sec, cranberry, lime",
    image: "https://images.unsplash.com/photo-1588280623695-7f52251a9bb2?w=400",
    category: "Classic Cocktails",
    alcoholContent: "16%"
  },
  {
    id: 9,
    name: "Piña Colada",
    price: 780,
    description: "White rum, coconut cream, pineapple juice",
    image: "https://images.unsplash.com/photo-1568391029225-e6aa3c2c8129?w=400",
    category: "Classic Cocktails",
    alcoholContent: "14%"
  },
  {
    id: 10,
    name: "Old Fashioned",
    price: 950,
    description: "Bourbon, bitters, sugar, orange peel",
    image: "https://images.unsplash.com/photo-1634582695334-e3c7e4f3f151?w=400",
    category: "Classic Cocktails",
    alcoholContent: "25%"
  },
  {
    id: 11,
    name: "Manhattan",
    price: 920,
    description: "Whisky, sweet vermouth, bitters, cherry",
    image: "https://images.unsplash.com/photo-1514361475036-8b6c30d4e499?w=400",
    category: "Classic Cocktails",
    alcoholContent: "24%"
  },
  {
    id: 12,
    name: "Daiquiri",
    price: 720,
    description: "White rum, fresh lime, simple syrup",
    image: "https://images.unsplash.com/photo-1560508801-e8e219b9dddb?w=400",
    category: "Classic Cocktails",
    alcoholContent: "16%"
  },

  // Vodka Drinks
  {
    id: 13,
    name: "Moscow Mule",
    price: 800,
    description: "Vodka, ginger beer, fresh lime, mint",
    image: "https://images.unsplash.com/photo-1623376375979-baf74a98af6c?w=400",
    category: "Vodka",
    isPopular: true,
    alcoholContent: "15%"
  },
  {
    id: 14,
    name: "Bloody Mary",
    price: 750,
    description: "Vodka, tomato juice, spices, celery",
    image: "https://images.unsplash.com/photo-1562095265-0b5c44da5191?w=400",
    category: "Vodka",
    alcoholContent: "14%"
  },
  {
    id: 15,
    name: "Vodka Martini",
    price: 900,
    description: "Premium vodka, dry vermouth, olive or lemon twist",
    image: "https://images.unsplash.com/photo-1514360915623-4023dc1fd57c?w=400",
    category: "Vodka",
    alcoholContent: "28%"
  },
  {
    id: 16,
    name: "Espresso Martini",
    price: 920,
    description: "Vodka, coffee liqueur, fresh espresso",
    image: "https://images.unsplash.com/photo-1695315420093-7e15f0a5df43?w=400",
    category: "Vodka",
    isPopular: true,
    alcoholContent: "18%"
  },

  // Whisky & Bourbon
  {
    id: 17,
    name: "Whisky Sour",
    price: 850,
    description: "Bourbon, lemon juice, sugar, egg white, bitters",
    image: "https://images.unsplash.com/photo-1613737047279-c46c7f54cc6f?w=400",
    category: "Whisky",
    alcoholContent: "20%"
  },
  {
    id: 18,
    name: "Whisky on the Rocks",
    price: 800,
    description: "Premium whisky served over ice",
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400",
    category: "Whisky",
    alcoholContent: "40%"
  },
  {
    id: 19,
    name: "Irish Coffee",
    price: 780,
    description: "Irish whisky, hot coffee, cream, sugar",
    image: "https://images.unsplash.com/photo-1526905252047-f71e7f67229f?w=400",
    category: "Whisky",
    alcoholContent: "16%"
  },
  {
    id: 20,
    name: "Mint Julep",
    price: 820,
    description: "Bourbon, fresh mint, sugar, crushed ice",
    image: "https://images.unsplash.com/photo-1618885472044-c0689e5c0e14?w=400",
    category: "Whisky",
    alcoholContent: "22%"
  },

  // Gin Cocktails
  {
    id: 21,
    name: "Gin & Tonic",
    price: 700,
    description: "Premium gin, tonic water, lime, botanicals",
    image: "https://images.unsplash.com/photo-1625555911413-5c3c5ef3d0bb?w=400",
    category: "Gin",
    isPopular: true,
    alcoholContent: "12%"
  },
  {
    id: 22,
    name: "Negroni",
    price: 880,
    description: "Gin, Campari, sweet vermouth, orange peel",
    image: "https://images.unsplash.com/photo-1630189371494-8c27e85a0c2d?w=400",
    category: "Gin",
    alcoholContent: "24%"
  },
  {
    id: 23,
    name: "Tom Collins",
    price: 750,
    description: "Gin, lemon juice, sugar, soda water",
    image: "https://images.unsplash.com/photo-1606759990546-b72bf1fe6db1?w=400",
    category: "Gin",
    alcoholContent: "14%"
  },
  {
    id: 24,
    name: "French 75",
    price: 950,
    description: "Gin, champagne, lemon juice, sugar",
    image: "https://images.unsplash.com/photo-1622890807842-f762e7550f73?w=400",
    category: "Gin",
    alcoholContent: "15%"
  },

  // Rum Cocktails
  {
    id: 25,
    name: "Mai Tai",
    price: 850,
    description: "Rum, orange curaçao, lime, orgeat, mint",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400",
    category: "Rum",
    alcoholContent: "18%"
  },
  {
    id: 26,
    name: "Dark & Stormy",
    price: 750,
    description: "Dark rum, ginger beer, lime",
    image: "https://images.unsplash.com/photo-1595981234058-1ab01d2e2b43?w=400",
    category: "Rum",
    alcoholContent: "16%"
  },
  {
    id: 27,
    name: "Zombie",
    price: 920,
    description: "Multiple rums, fruit juices, grenadine",
    image: "https://images.unsplash.com/photo-1599577180806-0e57ce67f71b?w=400",
    category: "Rum",
    alcoholContent: "22%"
  },

  // Wine
  {
    id: 28,
    name: "Red Wine (Glass)",
    price: 600,
    description: "Selection of premium red wines",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400",
    category: "Wine",
    isPopular: true,
    alcoholContent: "13%"
  },
  {
    id: 29,
    name: "White Wine (Glass)",
    price: 600,
    description: "Selection of premium white wines",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400",
    category: "Wine",
    isPopular: true,
    alcoholContent: "12%"
  },
  {
    id: 30,
    name: "Rosé Wine (Glass)",
    price: 650,
    description: "Crisp and refreshing rosé",
    image: "https://images.unsplash.com/photo-1580682032032-3e1c44bce6fc?w=400",
    category: "Wine",
    alcoholContent: "12%"
  },
  {
    id: 31,
    name: "Champagne (Glass)",
    price: 1200,
    description: "Premium French champagne",
    image: "https://images.unsplash.com/photo-1587911002492-f554be1e56aa?w=400",
    category: "Wine",
    alcoholContent: "12%"
  },

  // Beer & Cider
  {
    id: 32,
    name: "Tusker Lager",
    price: 350,
    description: "Kenya's premium lager beer",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
    category: "Beer",
    isPopular: true,
    alcoholContent: "4.2%"
  },
  {
    id: 33,
    name: "White Cap",
    price: 350,
    description: "Crisp Kenyan lager",
    image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400",
    category: "Beer",
    alcoholContent: "4%"
  },
  {
    id: 34,
    name: "Guinness",
    price: 400,
    description: "Classic Irish stout",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
    category: "Beer",
    alcoholContent: "4.2%"
  },
  {
    id: 35,
    name: "Heineken",
    price: 450,
    description: "Premium Dutch lager",
    image: "https://images.unsplash.com/photo-1618885472039-ab6bebe2f71e?w=400",
    category: "Beer",
    alcoholContent: "5%"
  },
  {
    id: 36,
    name: "Corona",
    price: 480,
    description: "Mexican lager with lime",
    image: "https://images.unsplash.com/photo-1625740898724-28df9a5dfe8c?w=400",
    category: "Beer",
    alcoholContent: "4.5%"
  },
  {
    id: 37,
    name: "Apple Cider",
    price: 420,
    description: "Crisp apple cider",
    image: "https://images.unsplash.com/photo-1631803824553-f3cabb7ec69e?w=400",
    category: "Beer",
    alcoholContent: "5%"
  },

  // Non-Alcoholic
  {
    id: 38,
    name: "Virgin Mojito",
    price: 450,
    description: "Fresh mint, lime, sugar, soda",
    image: "https://images.unsplash.com/photo-1622909643552-8cfe7c21dd8a?w=400",
    category: "Non-Alcoholic",
    isPopular: true,
    alcoholContent: "0%"
  },
  {
    id: 39,
    name: "Tropical Smoothie",
    price: 500,
    description: "Mango, pineapple, passion fruit, coconut",
    image: "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400",
    category: "Non-Alcoholic",
    alcoholContent: "0%"
  },
  {
    id: 40,
    name: "Fresh Lemonade",
    price: 350,
    description: "Freshly squeezed lemon, mint, soda",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400",
    category: "Non-Alcoholic",
    alcoholContent: "0%"
  },
  {
    id: 41,
    name: "Iced Tea",
    price: 300,
    description: "Refreshing lemon iced tea",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    category: "Non-Alcoholic",
    alcoholContent: "0%"
  },
  {
    id: 42,
    name: "Soft Drinks",
    price: 150,
    description: "Coca-Cola, Sprite, Fanta, Pepsi",
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400",
    category: "Non-Alcoholic",
    alcoholContent: "0%"
  },
  {
    id: 43,
    name: "Bottled Water",
    price: 100,
    description: "Still or sparkling",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400",
    category: "Non-Alcoholic",
    alcoholContent: "0%"
  },

  // Premium Spirits
  {
    id: 44,
    name: "Premium Whisky Shot",
    price: 650,
    description: "Johnnie Walker, Glenfiddich, Jack Daniel's",
    image: "https://images.unsplash.com/photo-1527281400156-239e65e24f43?w=400",
    category: "Spirits",
    alcoholContent: "40%"
  },
  {
    id: 45,
    name: "Premium Vodka Shot",
    price: 550,
    description: "Grey Goose, Absolut, Smirnoff",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400",
    category: "Spirits",
    alcoholContent: "40%"
  },
  {
    id: 46,
    name: "Tequila Shot",
    price: 600,
    description: "Jose Cuervo, Patrón, Don Julio",
    image: "https://images.unsplash.com/photo-1636416569650-8f70e3ae3d92?w=400",
    category: "Spirits",
    alcoholContent: "40%"
  },
  {
    id: 47,
    name: "Cognac",
    price: 900,
    description: "Hennessy, Rémy Martin, Courvoisier",
    image: "https://images.unsplash.com/photo-1641854810847-35ca6e05e8bd?w=400",
    category: "Spirits",
    alcoholContent: "40%"
  }
];

export const drinkCategories = [
  "All",
  "Signature Cocktails",
  "Classic Cocktails",
  "Vodka",
  "Whisky",
  "Gin",
  "Rum",
  "Wine",
  "Beer",
  "Non-Alcoholic",
  "Spirits"
];
