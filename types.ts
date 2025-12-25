
export enum ProductType {
  THRIFT = 'THRIFT',
  AUCTION = 'AUCTION',
  NEW = 'NEW'
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export enum VendorStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE'
}

export interface VendorBanner {
  id: string;
  image: string;
  active: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  verified: boolean;
  themeColor: string;
  followers: number;
  coverImage?: string;
  bio?: string;
  isSuspended?: boolean;
  joinDate?: string;
  status?: VendorStatus;
  hasBannerAccess?: boolean; // Admin privilege
  banners?: VendorBanner[]; // Array of slide images
  isStudent?: boolean; // New: Student Vendor Status
  studentIdExpiry?: string; // New: Expiry date for student ID
}

export interface VendorApplication {
  id: string;
  userId: string;
  realName: string;
  shopName: string;
  handle: string;
  idCardUrl: string;
  panCardUrl: string;
  bankInfo: string;
  qrCodeUrl: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt: string;
  type?: 'NORMAL' | 'STUDENT'; // New: Application Type
  collegeName?: string; // New: For Student Vendors
  studentIdExpiry?: string; // New: Expiry date for student ID
}

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  images: string[]; 
  image: string; 
  vendor: Vendor;
  type: ProductType;
  likes: number;
  endsAt?: Date; 
  bids?: number; 
  currentBid?: number;
  size?: string;
  condition?: string;
  reviews: Review[];
  description?: string;
  
  // New Features
  promotedUntil?: string; // ISO Date string if boosted
  releaseDate?: string;   // ISO Date string if it's a scheduled drop
}

export interface CartItem extends Product {
  quantity: number;
  discount?: number; // Discount percentage
}

export enum MessageSender {
  USER = 'USER',
  VENDOR = 'VENDOR',
  SYSTEM = 'SYSTEM'
}

export enum HaggleGameType {
  SPIN_WHEEL = 'SPIN_WHEEL',
  LUDO_ROLL = 'LUDO_ROLL',
  EMOJI_BATTLE = 'EMOJI_BATTLE',
  QUIZ_DUEL = 'QUIZ_DUEL',
  TAP_BATTLE = 'TAP_BATTLE',
  CARD_FLIP = 'CARD_FLIP',
  GUESS_NUMBER = 'GUESS_NUMBER',
  TRUTH_DARE = 'TRUTH_DARE',
  REVERSE_AUCTION = 'REVERSE_AUCTION',
  MEME_BATTLE = 'MEME_BATTLE',
  SCRATCH_OFF = 'SCRATCH_OFF'
}

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: Date;
  isOffer?: boolean;
  offerAmount?: number;
  gameInvite?: HaggleGameType;
  gameResult?: string;
  gameDiscount?: number; // Store the winning discount
}

export interface AdminMessage {
  id: string;
  vendorId: string;
  text: string;
  sender: 'ADMIN' | 'VENDOR';
  timestamp: Date;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'ORDER' | 'BID' | 'SYSTEM' | 'PROMO';
  read: boolean;
  time: string;
}

export interface Order {
  id: string;
  product: Product;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  date: string;
  total: number;
  discount?: number;
  tokensUsed?: number;
}

export interface Bid {
  id: string;
  user: string;
  amount: number;
  time: string;
}

export type ToastType = 'SUCCESS' | 'ERROR' | 'INFO' | 'WARNING';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

// --- GAMIFICATION TYPES ---

export enum GameRewardType {
  COUPON = 'COUPON',
  TICKET = 'TICKET', // Concert/Event Ticket
  TOKEN_PACK = 'TOKEN_PACK',
  MYSTERY_ITEM = 'MYSTERY_ITEM'
}

export interface GameReward {
  id: string;
  type: GameRewardType;
  name: string;
  value: string; // e.g., "50% OFF", "VIP PASS", "Item #123"
  code?: string; // e.g., "SUMMER50"
  description: string;
  rarity: 'COMMON' | 'RARE' | 'LEGENDARY';
  image?: string;
  stock: number; // Inventory tracking
}

export interface VendorGame {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  entryCost: number; // In Tokens
  type: 'SLOTS' | 'RAFFLE'; // Changed GACHAPON to SLOTS
  rewards: GameReward[]; // Possible rewards
  endsAt?: string;
}

export interface UserReward {
  id: string;
  gameId: string;
  reward: GameReward;
  wonAt: string;
  redeemed: boolean;
}

// --- WALLET / TRANSACTION TYPES ---

export type TransactionType = 'DEPOSIT' | 'SPEND' | 'EARN' | 'REFUND';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number; // Positive for IN, Negative for OUT
  description: string;
  date: string; // ISO String
  method?: 'ESEWA' | 'KHALTI' | 'FONEPAY' | 'GAME_WIN' | 'GAME_ENTRY' | 'SYSTEM_BONUS' | 'BOOST_FEE';
  userName?: string; // For Admin Tracking
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  path: string;
  theme: 'pink' | 'blue' | 'green' | 'purple' | 'orange';
  isAd?: boolean;
}

// --- MARKETING TYPES ---
export interface Campaign {
  id: string;
  vendorId: string;
  productId: string;
  productImage: string;
  productTitle: string;
  placement: 'FEED' | 'AUCTION_HIGHLIGHT' | 'HERO_SLIDER';
  dailyBudget: number; // In MT
  duration: number; // Days
  totalCost: number; // dailyBudget * duration
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'REJECTED';
  stats: {
    impressions: number;
    clicks: number;
    cpc: number; // Cost per click
  };
  createdAt: string;
}
