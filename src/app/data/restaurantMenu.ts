export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
}

export const restaurantMenu: MenuItem[] = [
  // Appetizers & Starters
  {
    id: 1,
    name: "Caesar Salad",
    price: 850,
    description: "Crisp romaine lettuce, parmesan cheese, croutons, classic Caesar dressing",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    category: "Appetizers",
    isPopular: true,
    isVegetarian: true
  },
  {
    id: 2,
    name: "Beef Samosa (3 pcs)",
    price: 650,
    description: "Crispy pastry filled with spiced minced beef and vegetables",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    category: "Appetizers",
    isSpicy: true
  },
  {
    id: 3,
    name: "Prawn Cocktail",
    price: 1200,
    description: "Fresh prawns with tangy cocktail sauce, served on a bed of lettuce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
    category: "Appetizers"
  },
  {
    id: 4,
    name: "Chicken Wings (6 pcs)",
    price: 900,
    description: "Crispy fried wings with your choice of BBQ, buffalo, or honey mustard sauce",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400",
    category: "Appetizers",
    isPopular: true
  },
  {
    id: 5,
    name: "Spring Rolls (4 pcs)",
    price: 700,
    description: "Vegetable spring rolls with sweet chili dipping sauce",
    image: "https://images.unsplash.com/photo-1607330289024-eebc71c61d7b?w=400",
    category: "Appetizers",
    isVegetarian: true
  },
  {
    id: 6,
    name: "Garlic Bread",
    price: 550,
    description: "Toasted French bread with garlic butter and herbs",
    image: "https://images.unsplash.com/photo-1573140401552-388e7c8bc5e7?w=400",
    category: "Appetizers",
    isVegetarian: true
  },

  // Soups
  {
    id: 7,
    name: "Cream of Mushroom Soup",
    price: 750,
    description: "Rich and creamy mushroom soup with fresh herbs",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
    category: "Soups",
    isVegetarian: true
  },
  {
    id: 8,
    name: "Chicken Corn Soup",
    price: 700,
    description: "Traditional chicken and sweet corn soup",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400",
    category: "Soups"
  },
  {
    id: 9,
    name: "Tomato Basil Soup",
    price: 650,
    description: "Classic tomato soup with fresh basil",
    image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400",
    category: "Soups",
    isVegetarian: true
  },

  // Main Course - Meat & Poultry
  {
    id: 10,
    name: "Nyama Choma Platter",
    price: 2200,
    description: "Traditional grilled beef with kachumbari and ugali",
    image: "https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?w=400",
    category: "Main Course",
    isPopular: true
  },
  {
    id: 11,
    name: "Grilled Chicken Breast",
    price: 1600,
    description: "Marinated grilled chicken breast with herbs, served with vegetables and choice of side",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400",
    category: "Main Course",
    isPopular: true
  },
  {
    id: 12,
    name: "Beef Steak",
    price: 2800,
    description: "Prime beef tenderloin with peppercorn sauce, mashed potatoes, and grilled vegetables",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400",
    category: "Main Course",
    isPopular: true
  },
  {
    id: 13,
    name: "Chicken Tikka Masala",
    price: 1650,
    description: "Grilled chicken in creamy tomato curry sauce, served with rice or naan",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
    category: "Main Course",
    isSpicy: true
  },
  {
    id: 14,
    name: "BBQ Ribs",
    price: 2400,
    description: "Slow-cooked pork ribs with BBQ sauce, coleslaw, and fries",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
    category: "Main Course"
  },
  {
    id: 15,
    name: "Lamb Chops",
    price: 2600,
    description: "Grilled lamb chops with mint sauce and roasted vegetables",
    image: "https://images.unsplash.com/photo-1619571521351-87a3e81f5fc4?w=400",
    category: "Main Course"
  },

  // Seafood
  {
    id: 16,
    name: "Grilled Tilapia",
    price: 1800,
    description: "Fresh whole tilapia grilled with lemon butter, served with rice and vegetables",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400",
    category: "Seafood",
    isPopular: true
  },
  {
    id: 17,
    name: "Prawns Curry",
    price: 2100,
    description: "Jumbo prawns in coconut curry sauce with rice",
    image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=400",
    category: "Seafood",
    isSpicy: true
  },
  {
    id: 18,
    name: "Fish & Chips",
    price: 1500,
    description: "Beer-battered fish fillet with crispy fries and tartar sauce",
    image: "https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=400",
    category: "Seafood"
  },
  {
    id: 19,
    name: "Seafood Pasta",
    price: 1900,
    description: "Linguine with mixed seafood in garlic white wine sauce",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    category: "Seafood"
  },

  // Vegetarian
  {
    id: 20,
    name: "Vegetarian Platter",
    price: 1400,
    description: "Seasonal grilled vegetables, lentils, rice, and salad",
    image: "https://images.unsplash.com/photo-1540914124281-342587941389?w=400",
    category: "Vegetarian",
    isVegetarian: true,
    isPopular: true
  },
  {
    id: 21,
    name: "Mushroom Risotto",
    price: 1550,
    description: "Creamy Italian rice with wild mushrooms and parmesan",
    image: "https://images.unsplash.com/photo-1476124369491-f7addf4469a4?w=400",
    category: "Vegetarian",
    isVegetarian: true
  },
  {
    id: 22,
    name: "Vegetable Stir Fry",
    price: 1300,
    description: "Asian-style stir-fried vegetables with noodles or rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
    category: "Vegetarian",
    isVegetarian: true
  },
  {
    id: 23,
    name: "Paneer Tikka",
    price: 1450,
    description: "Grilled cottage cheese with spices, served with naan and chutney",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400",
    category: "Vegetarian",
    isVegetarian: true,
    isSpicy: true
  },

  // Pasta & Italian
  {
    id: 24,
    name: "Spaghetti Bolognese",
    price: 1350,
    description: "Classic Italian pasta with rich meat sauce and parmesan",
    image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400",
    category: "Pasta",
    isPopular: true
  },
  {
    id: 25,
    name: "Chicken Alfredo",
    price: 1500,
    description: "Fettuccine in creamy alfredo sauce with grilled chicken",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400",
    category: "Pasta"
  },
  {
    id: 26,
    name: "Penne Arrabbiata",
    price: 1250,
    description: "Penne pasta in spicy tomato sauce with garlic and herbs",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    isVegetarian: true,
    isSpicy: true
  },

  // Burgers & Sandwiches
  {
    id: 27,
    name: "Mofel Signature Burger",
    price: 1200,
    description: "Double beef patty, cheese, lettuce, tomato, special sauce, served with fries",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    isPopular: true
  },
  {
    id: 28,
    name: "Chicken Burger",
    price: 1100,
    description: "Crispy or grilled chicken breast, lettuce, tomato, mayo, served with fries",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400",
    category: "Burgers"
  },
  {
    id: 29,
    name: "Club Sandwich",
    price: 1050,
    description: "Triple-decker with chicken, bacon, lettuce, tomato, and mayo",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
    category: "Burgers"
  },

  // Desserts
  {
    id: 30,
    name: "Chocolate Lava Cake",
    price: 650,
    description: "Warm chocolate cake with molten center, served with vanilla ice cream",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400",
    category: "Desserts",
    isPopular: true
  },
  {
    id: 31,
    name: "Tiramisu",
    price: 700,
    description: "Classic Italian coffee-flavored dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
    category: "Desserts",
    isPopular: true
  },
  {
    id: 32,
    name: "Cheesecake",
    price: 750,
    description: "New York style cheesecake with berry compote",
    image: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400",
    category: "Desserts"
  },
  {
    id: 33,
    name: "Fresh Fruit Platter",
    price: 550,
    description: "Selection of seasonal fresh fruits",
    image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400",
    category: "Desserts",
    isVegetarian: true
  },
  {
    id: 34,
    name: "Ice Cream Sundae",
    price: 600,
    description: "Three scoops with chocolate sauce, nuts, and whipped cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
    category: "Desserts"
  },
  {
    id: 35,
    name: "Crème Brûlée",
    price: 680,
    description: "Classic French dessert with caramelized sugar crust",
    image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400",
    category: "Desserts"
  },

  // Beverages
  {
    id: 36,
    name: "Fresh Orange Juice",
    price: 350,
    description: "Freshly squeezed orange juice",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Beverages",
    isVegetarian: true
  },
  {
    id: 37,
    name: "Mango Smoothie",
    price: 400,
    description: "Creamy mango smoothie with yogurt",
    image: "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400",
    category: "Beverages",
    isVegetarian: true
  },
  {
    id: 38,
    name: "Cappuccino",
    price: 300,
    description: "Classic Italian coffee with steamed milk",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    category: "Beverages",
    isVegetarian: true
  },
  {
    id: 39,
    name: "Iced Coffee",
    price: 320,
    description: "Cold brew coffee served over ice",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
    category: "Beverages",
    isVegetarian: true
  },
  {
    id: 40,
    name: "Soft Drinks",
    price: 150,
    description: "Coca-Cola, Sprite, Fanta, or Pepsi",
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400",
    category: "Beverages",
    isVegetarian: true
  }
];

export const menuCategories = [
  "All",
  "Appetizers",
  "Soups",
  "Main Course",
  "Seafood",
  "Vegetarian",
  "Pasta",
  "Burgers",
  "Desserts",
  "Beverages"
];
