export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
}

export const menuData: MenuItem[] = [
  // Ngopi
  {
    id: 1,
    name: "V60 Hand Brew",
    description: "Specialty beans from Gayo with floral and fruity notes.",
    price: 35000,
    category: "Ngopi",
    image: "/menu/v60.png",
  },
  {
    id: 2,
    name: "Espresso On The Rock",
    description: "Double shot of our signature house blend over ice.",
    price: 28000,
    category: "Ngopi",
    image: "/menu/espresso.png",
  },
  {
    id: 3,
    name: "Flat White",
    description: "Smooth micro-foam poured over a double shot of espresso.",
    price: 32000,
    category: "Ngopi",
    image: "/menu/flat-white.png",
  },
  {
    id: 4,
    name: "Cold Brew Tonic",
    description: "24-hour steeped cold brew mixed with premium tonic water.",
    price: 38000,
    category: "Ngopi",
    image: "/menu/cold-brew.png",
  },

  // Minuman
  {
    id: 5,
    name: "Matcha Latte",
    description: "Uji Matcha from Japan whisked with creamy steamed milk.",
    price: 35000,
    category: "Minuman",
    image: "/menu/matcha.png",
  },
  {
    id: 6,
    name: "Earl Grey Tea",
    description: "Classic black tea infused with bergamot oil.",
    price: 25000,
    category: "Minuman",
    image: "/menu/earl-grey.png",
  },
  {
    id: 7,
    name: "Sparkling Lemonade",
    description: "Freshly squeezed lemon with soda and a hint of mint.",
    price: 30000,
    category: "Minuman",
    image: "/menu/lemonade.png",
  },

  // Milkshakes
  {
    id: 8,
    name: "Classic Vanilla",
    description: "Premium Madagascar vanilla bean ice cream blend.",
    price: 42000,
    category: "Milkshakes",
    image: "/menu/vanilla-milkshake.png",
  },
  {
    id: 9,
    name: "Dark Chocolate Bourbon",
    description: "Rich 70% dark chocolate with a touch of sea salt.",
    price: 45000,
    category: "Milkshakes",
    image: "/menu/chocolate-milkshake.png",
  },
  {
    id: 10,
    name: "Salted Caramel Biscoff",
    description: "House-made salted caramel with Biscoff biscuit crumbs.",
    price: 48000,
    category: "Milkshakes",
    image: "/menu/caramel-milkshake.png",
  },

  // Makan Makan
  {
    id: 11,
    name: "Truffle Fries",
    description: "Crispy hand-cut fries drizzled with premium truffle oil.",
    price: 45000,
    category: "Makan Makan",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80",
  },
  {
    id: 12,
    name: "Classic Beef Burger",
    description: "Wagyu beef patty, cheddar, and caramelized onions on brioche.",
    price: 85000,
    category: "Makan Makan",
    image: "/menu/beef-burger.jpg",
  },
  {
    id: 13,
    name: "Spaghetti Aglio Olio",
    description: "Al dente pasta with garlic, olive oil, and smoked beef.",
    price: 65000,
    category: "Makan Makan",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
  },
  {
    id: 14,
    name: "Chicken Teriyaki Bowl",
    description: "Grilled chicken over jasmine rice with seasonal greens.",
    price: 55000,
    category: "Makan Makan",
    image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80",
  },
];
