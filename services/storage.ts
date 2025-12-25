
import { Product, Vendor, Order, VendorApplication, AdminMessage, UserReward, VendorGame, Transaction, HeroSlide, Campaign } from '../types';
import { INITIAL_PRODUCTS, INITIAL_VENDORS, INITIAL_ORDERS, INITIAL_GAMES, INITIAL_NOTIFICATIONS, INITIAL_HERO_SLIDES } from '../constants';

const STORAGE_KEYS = {
  PRODUCTS: 'milijuli_products',
  VENDORS: 'milijuli_vendors',
  ORDERS: 'milijuli_orders',
  APPLICATIONS: 'milijuli_applications',
  ADMIN_MESSAGES: 'milijuli_admin_messages',
  USER_MT: 'milijuli_user_mt',
  USER_TRANSACTIONS: 'milijuli_user_transactions',
  USER_REWARDS: 'milijuli_user_rewards',
  WISHLIST: 'milijuli_wishlist',
  CART: 'milijuli_cart',
  FOLLOWING: 'milijuli_following',
  NOTIFICATIONS: 'milijuli_notifications',
  GAMES: 'milijuli_games',
  HERO_SLIDES: 'milijuli_hero_slides',
  CAMPAIGNS: 'milijuli_campaigns'
};

export const StorageService = {
  // Initialize
  init: () => {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.VENDORS)) {
      localStorage.setItem(STORAGE_KEYS.VENDORS, JSON.stringify(INITIAL_VENDORS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(INITIAL_ORDERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USER_MT)) {
      localStorage.setItem(STORAGE_KEYS.USER_MT, '500');
    }
    if (!localStorage.getItem(STORAGE_KEYS.USER_TRANSACTIONS)) {
      // Initial Welcome Bonus Transaction
      const initialTx: Transaction[] = [{
        id: 'tx-init',
        type: 'EARN',
        amount: 500,
        description: 'Welcome Bonus',
        date: new Date().toISOString(),
        method: 'SYSTEM_BONUS',
        userName: 'New User'
      }];
      localStorage.setItem(STORAGE_KEYS.USER_TRANSACTIONS, JSON.stringify(initialTx));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.GAMES)) {
      localStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(INITIAL_GAMES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.HERO_SLIDES)) {
      localStorage.setItem(STORAGE_KEYS.HERO_SLIDES, JSON.stringify(INITIAL_HERO_SLIDES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CAMPAIGNS)) {
      localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify([]));
    }
  },

  // Products
  getProducts: (): Product[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]'),
  saveProduct: (product: Product) => {
    const products = StorageService.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.unshift(product);
    }
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return products;
  },
  deleteProduct: (id: string) => {
    const products = StorageService.getProducts().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return products;
  },

  // Vendors
  getVendors: (): Vendor[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.VENDORS) || '[]'),
  saveVendor: (vendor: Vendor) => {
     const vendors = StorageService.getVendors();
     const index = vendors.findIndex(v => v.id === vendor.id);
     if (index >= 0) vendors[index] = vendor;
     else vendors.push(vendor);
     localStorage.setItem(STORAGE_KEYS.VENDORS, JSON.stringify(vendors));
     return vendors;
  },

  // Orders
  getOrders: (): Order[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
  saveOrder: (order: Order) => {
    const orders = StorageService.getOrders();
    const index = orders.findIndex(o => o.id === order.id);
    if (index >= 0) orders[index] = order;
    else orders.unshift(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return orders;
  },

  // Games
  getGames: (): VendorGame[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.GAMES) || '[]'),
  saveGame: (game: VendorGame) => {
    const games = StorageService.getGames();
    const index = games.findIndex(g => g.id === game.id);
    if (index >= 0) games[index] = game;
    else games.push(game);
    localStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(games));
    return games;
  },
  deleteGame: (id: string) => {
    const games = StorageService.getGames().filter(g => g.id !== id);
    localStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(games));
    return games;
  },

  // Hero Slides
  getHeroSlides: (): HeroSlide[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.HERO_SLIDES) || '[]'),
  saveHeroSlide: (slide: HeroSlide) => {
    const slides = StorageService.getHeroSlides();
    slides.push(slide); // Add new slide to end
    localStorage.setItem(STORAGE_KEYS.HERO_SLIDES, JSON.stringify(slides));
    return slides;
  },
  deleteHeroSlide: (id: string) => {
    const slides = StorageService.getHeroSlides().filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.HERO_SLIDES, JSON.stringify(slides));
    return slides;
  },

  // Campaigns
  getCampaigns: (): Campaign[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.CAMPAIGNS) || '[]'),
  saveCampaign: (campaign: Campaign) => {
    const campaigns = StorageService.getCampaigns();
    const index = campaigns.findIndex(c => c.id === campaign.id);
    if (index >= 0) campaigns[index] = campaign;
    else campaigns.unshift(campaign);
    localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
    return campaigns;
  },
  
  // User Data (MT, Rewards, etc)
  getUserMT: (): number => parseInt(localStorage.getItem(STORAGE_KEYS.USER_MT) || '500'),
  updateUserMT: (amount: number) => { // amount can be negative
    const current = StorageService.getUserMT();
    const newVal = current + amount;
    localStorage.setItem(STORAGE_KEYS.USER_MT, newVal.toString());
    return newVal;
  },

  // Transactions
  getTransactions: (): Transaction[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_TRANSACTIONS) || '[]'),
  addTransaction: (tx: Transaction) => {
    const transactions = StorageService.getTransactions();
    transactions.unshift(tx); // Add to top
    localStorage.setItem(STORAGE_KEYS.USER_TRANSACTIONS, JSON.stringify(transactions));
    return transactions;
  },
  
  // Generic Data Helpers
  getData: <T>(key: string, defaultVal: T): T => {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultVal;
  },
  saveData: <T>(key: string, data: T) => {
      localStorage.setItem(key, JSON.stringify(data));
  }
};

export { STORAGE_KEYS };
