# Milijuli Technical Architecture Specification

## 1. SQL Database Schema (PostgreSQL)

```sql
-- Users & Auth
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username VARCHAR(50) UNIQUE NOT NULL,
  phone_number VARCHAR(15) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE,
  password_hash TEXT NOT NULL,
  avatar_url TEXT,
  role ENUM('USER', 'VENDOR', 'ADMIN') DEFAULT 'USER',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor Profiles (Linked to Users)
CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  shop_name VARCHAR(100) NOT NULL,
  shop_handle VARCHAR(50) UNIQUE NOT NULL,
  theme_color VARCHAR(20) DEFAULT '#ff00ff',
  cover_image_url TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products (Thrift & Auction items)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES vendors(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  category_id INTEGER,
  type ENUM('THRIFT', 'AUCTION', 'NEW') DEFAULT 'THRIFT',
  status ENUM('ACTIVE', 'SOLD', 'EXPIRED') DEFAULT 'ACTIVE',
  
  -- Auction Specifics
  auction_end_time TIMESTAMP WITH TIME ZONE,
  starting_bid DECIMAL(10, 2),
  current_bid DECIMAL(10, 2),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product Images
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0
);

-- Bids (For Auctions)
CREATE TABLE bids (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  amount DECIMAL(10, 2) NOT NULL,
  placed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Haggle Chat Sessions
CREATE TABLE haggle_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  vendor_id UUID REFERENCES vendors(id),
  status ENUM('ACTIVE', 'ACCEPTED', 'REJECTED') DEFAULT 'ACTIVE',
  final_agreed_price DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat Messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES haggle_sessions(id),
  sender_id UUID REFERENCES users(id), -- Null for System/Bot
  message_text TEXT,
  message_type ENUM('TEXT', 'OFFER', 'GAME_INVITE', 'GAME_RESULT') DEFAULT 'TEXT',
  meta_data JSONB, -- Stores game results, offer amounts
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  amount DECIMAL(10, 2) NOT NULL,
  payment_method ENUM('ESEWA', 'KHALTI', 'FONEPAY', 'COD', 'WHATSAPP_COORD') NOT NULL,
  status ENUM('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 2. API Endpoints (REST)

### Auth & User
1.  `POST /api/auth/register` - Create new user account.
2.  `POST /api/auth/login` - Authenticate and get JWT.
3.  `GET /api/user/profile` - Get current user details.
4.  `PUT /api/user/profile` - Update avatar/bio.

### Products & Marketplace
5.  `GET /api/products` - List products with filtering (category, price, type).
6.  `GET /api/products/{id}` - Get single product details.
7.  `GET /api/products/feed` - Get personalized algorithmic feed.
8.  `POST /api/products` - Create new listing (Vendor only).
9.  `POST /api/products/{id}/like` - Like a product.

### Auctions
10. `GET /api/auctions/live` - Get currently active auctions.
11. `POST /api/auctions/{id}/bid` - Place a bid on an auction item.
12. `GET /api/auctions/{id}/bids` - Get bid history for an item.

### Vendor System
13. `GET /api/vendors/{handle}` - Get vendor public profile & catalog.
14. `GET /api/vendor/dashboard/stats` - Get sales analytics (Revenue, Orders).
15. `PUT /api/vendor/shop-settings` - Update shop theme, banner, name.

### Haggle & Chat
16. `POST /api/haggle/start` - Initiate a haggle session for a product.
17. `GET /api/haggle/{sessionId}/messages` - Get chat history.
18. `POST /api/haggle/{sessionId}/message` - Send a message or offer.
19. `POST /api/haggle/{sessionId}/game-result` - Record game outcome (discount won).

### Orders
20. `POST /api/orders/create` - Create order (triggers WhatsApp flow or Payment Gateway).
