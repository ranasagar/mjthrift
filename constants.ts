
import { Product, ProductType, Vendor, Notification, Order, Bid, VendorStatus, VendorGame, GameRewardType, HeroSlide } from "./types";

export const CATEGORIES = [
  'Streetwear', 'Vintage', 'Sneakers', 'Tech', 'Y2K', 'Luxury', 'Art', 'Accessories'
];

// --- THEME DEFINITIONS ---
export const VENDOR_THEMES: Record<string, any> = {
  'neon-punk': {
    id: 'neon-punk',
    name: 'Neon Punk',
    bg: 'bg-black',
    text: 'text-white',
    accent: 'text-neon-pink',
    button: 'bg-neon-pink text-black',
    border: 'border-neon-pink',
    cardBg: 'bg-white/5',
    cardBorder: 'border-white/10',
    gradient: 'from-purple-500 to-pink-500'
  },
  'cyber-blue': {
    id: 'cyber-blue',
    name: 'Cyber Blue',
    bg: 'bg-slate-950',
    text: 'text-cyan-50',
    accent: 'text-cyan-400',
    button: 'bg-cyan-500 text-black',
    border: 'border-cyan-500',
    cardBg: 'bg-slate-900',
    cardBorder: 'border-cyan-500/30',
    gradient: 'from-cyan-500 to-blue-600'
  },
  'eco-green': {
    id: 'eco-green',
    name: 'Eco Green',
    bg: 'bg-stone-950',
    text: 'text-stone-100',
    accent: 'text-emerald-400',
    button: 'bg-emerald-600 text-white',
    border: 'border-emerald-500',
    cardBg: 'bg-stone-900',
    cardBorder: 'border-emerald-500/30',
    gradient: 'from-green-600 to-emerald-800'
  },
  'solar-flare': {
    id: 'solar-flare',
    name: 'Solar Flare',
    bg: 'bg-orange-950',
    text: 'text-orange-50',
    accent: 'text-orange-400',
    button: 'bg-orange-500 text-black',
    border: 'border-orange-500',
    cardBg: 'bg-orange-900/40',
    cardBorder: 'border-orange-500/30',
    gradient: 'from-yellow-500 to-red-600'
  }
};

export const INITIAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 's1',
    title: "NO MORE\nFULL PRICE.",
    subtitle: "Play Ludo & Win Discounts",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200", // Gaming Arcade
    path: "/auction",
    theme: 'pink'
  },
  {
    id: 's2',
    title: "LIVE\nAUCTIONS",
    subtitle: "Grails starting at Rs. 1",
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=1200", // Sneaker Wall
    path: "/auction",
    theme: 'blue'
  },
  {
    id: 's_student',
    title: "STUDENT\nPOWER",
    subtitle: "Start Selling for Free with ID",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200", // Student group
    path: "/become-vendor",
    theme: 'green'
  },
  {
    id: 's4',
    title: "KATHMANDU\nKICKS",
    subtitle: "New Collection Drop",
    image: "https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&q=80&w=1200", // Streetwear Model
    path: "/shop/v1",
    theme: 'orange',
    isAd: true
  },
  {
    id: 's3',
    title: "100%\nVERIFIED",
    subtitle: "Authentic Thrift Only",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=1200", // Vintage Clothes
    path: "/thrift",
    theme: 'green'
  }
];

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'Kathmandu Kicks',
    handle: '@ktm_kicks',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', // Cool Guy
    coverImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800', // Sneakers
    rating: 4.8,
    verified: true,
    themeColor: 'neon-punk',
    followers: 12500,
    bio: 'Premium sneakers & streetwear from the heart of KTM 👟',
    status: VendorStatus.ONLINE
  },
  {
    id: 'v2',
    name: 'Pokhara Vintage',
    handle: '@pkr_vintage',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', // Cool Girl
    coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800', // Nature/Vintage
    rating: 4.5,
    verified: true,
    themeColor: 'cyber-blue',
    followers: 8200,
    bio: 'Rare 90s finds and retro gear. Shipping Nepal-wide! 📦',
    status: VendorStatus.OFFLINE
  },
  {
    id: 'v3',
    name: 'Dharan Drip',
    handle: '@dharan_drip',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', // Another Guy
    coverImage: 'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?auto=format&fit=crop&q=80&w=800', // Graffiti
    rating: 4.9,
    verified: true,
    themeColor: 'eco-green',
    followers: 5400,
    bio: 'Curated street fashion. No fakes, just drip. 💧',
    status: VendorStatus.ONLINE
  }
];

export const INITIAL_GAMES: VendorGame[] = [
  {
    id: 'g1',
    vendorId: 'v1',
    title: 'Neon Slots',
    description: 'Jackpot: Win a FREE pair of sneakers!',
    entryCost: 50,
    type: 'SLOTS',
    rewards: [
      { id: 'r1', type: GameRewardType.COUPON, name: '10% OFF Coupon', value: '10% OFF', description: 'Valid on any sneaker.', rarity: 'COMMON', stock: 100 },
      { id: 'r2', type: GameRewardType.COUPON, name: '50% OFF Coupon', value: '50% OFF', description: 'Huge discount on your next order!', rarity: 'LEGENDARY', stock: 5 },
      { id: 'r3', type: GameRewardType.TICKET, name: 'KTM Live Ticket', value: 'Concert Tix', description: 'Entry to local underground gig.', rarity: 'RARE', image: 'https://cdn-icons-png.flaticon.com/512/2503/2503509.png', stock: 10 },
    ]
  },
  {
    id: 'g2',
    vendorId: 'v3',
    title: 'Mystery Drip',
    description: 'Win exclusive stickers and discount codes.',
    entryCost: 20,
    type: 'RAFFLE', 
    rewards: [
       { id: 'r4', type: GameRewardType.COUPON, name: 'Free Shipping', value: 'Free Ship', description: 'No delivery charge.', rarity: 'COMMON', stock: 50 },
       { id: 'r5', type: GameRewardType.MYSTERY_ITEM, name: 'Sticker Pack', value: 'Stickers', description: 'Pack of 5 cool stickers.', rarity: 'RARE', stock: 20 }
    ]
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Vintage North Face Nuptse 700',
    price: 8500,
    originalPrice: 15000,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&q=80&w=800',
    ],
    vendor: INITIAL_VENDORS[0],
    type: ProductType.THRIFT,
    likes: 245,
    size: 'M',
    condition: '9/10',
    description: "Original 90s puffer. Super warm, slight fade on the collar but adds character. Zipper works perfectly.",
    reviews: [
       { id: 'r1', user: 'Suman', avatar: '', rating: 5, comment: 'Exactly as described! Super warm.', date: '2 days ago' },
       { id: 'r2', user: 'Anjali', avatar: '', rating: 4, comment: 'Haggling was fun lol', date: '1 week ago' }
    ]
  },
  {
    id: 'p2',
    title: 'Rare Cyberpunk Bomber Jacket',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600',
    images: [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&q=80&w=800'
    ],
    vendor: INITIAL_VENDORS[1],
    type: ProductType.AUCTION,
    endsAt: new Date(Date.now() + 3600000), // 1 hour from now
    bids: 12,
    currentBid: 4500,
    likes: 890,
    size: 'L',
    condition: 'New with tags',
    reviews: []
  },
  {
    id: 'p3',
    title: 'Retro Film Camera (Working)',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[0],
    type: ProductType.THRIFT,
    likes: 120,
    condition: 'Vintage',
    reviews: []
  },
  {
    id: 'p4',
    title: 'Y2K Denim Jeans',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1584370848010-d7cc637703e6?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1584370848010-d7cc637703e6?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[1],
    type: ProductType.THRIFT,
    likes: 56,
    size: 'S',
    condition: '8/10',
    reviews: []
  },
  {
    id: 'p5',
    title: 'Jordan 1 Chicago (2015)',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[2],
    type: ProductType.AUCTION,
    endsAt: new Date(Date.now() + 7200000), // 2 hours
    bids: 45,
    currentBid: 28000,
    likes: 1200,
    size: 'US 9',
    condition: 'Used - Good',
    reviews: []
  },
  {
    id: 'p6',
    title: 'Sony Walkman Cassette',
    price: 5000,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[1],
    type: ProductType.THRIFT,
    likes: 88,
    condition: 'Collector Item',
    reviews: []
  },
  {
    id: 'p7',
    title: 'Nike Dunk Low Panda',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[0],
    type: ProductType.THRIFT,
    likes: 420,
    size: 'US 8',
    condition: '10/10',
    reviews: []
  },
  {
    id: 'p8',
    title: 'Vintage Levis 501',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600',
    images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600'],
    vendor: INITIAL_VENDORS[2],
    type: ProductType.THRIFT,
    likes: 150,
    size: '32',
    condition: 'Faded',
    reviews: []
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Outbid Alert! ⚠️', message: 'Someone bid Rs. 4600 on Cyberpunk Jacket.', type: 'BID', read: false, time: '2m ago' },
  { id: 'n2', title: 'Order Shipped 🚚', message: 'Your Vintage North Face is on the way!', type: 'ORDER', read: true, time: '1h ago' },
  { id: 'n3', title: 'Price Drop 📉', message: 'Nike Dunk Low Panda is now 10% off.', type: 'PROMO', read: true, time: '4h ago' },
  { id: 'n4', title: 'Welcome to Milijuli', message: 'Here is 500 MT to start your journey.', type: 'SYSTEM', read: true, time: '1d ago' },
];

export const INITIAL_ORDERS: Order[] = [
  { id: 'o1', product: INITIAL_PRODUCTS[0], status: 'SHIPPED', date: 'Oct 24, 2025', total: 8500 },
  { id: 'o2', product: INITIAL_PRODUCTS[5], status: 'DELIVERED', date: 'Sep 12, 2025', total: 5000 },
];

export const INITIAL_BIDS: Bid[] = [
  { id: 'b1', user: 'User882', amount: 4500, time: '2m ago' },
  { id: 'b2', user: 'HypeBeast_NP', amount: 4200, time: '15m ago' },
  { id: 'b3', user: 'ThriftKing', amount: 3800, time: '1h ago' },
  { id: 'b4', user: 'Newbie123', amount: 2000, time: '3h ago' },
];
