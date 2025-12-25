
# Milijuli UI/UX Screen Specifications (Phase 6 Final)

## 1. Splash Screen
*   **Visuals**: Deep black background (`#050505`). Center logo "Milijuli" in Neon Pink.
*   **Animation**: Logo pulses (breathing effect). Background has subtle floating neon orbs.
*   **Action**: Auto-transition to Onboarding after 2s.

## 2. Onboarding Flow
*   **Layout**: Full-screen swiper.
*   **Slide 1**: "Thrift like a Pro" – Illustration of a sneaker with neon outlines.
*   **Slide 2**: "Haggle & Win" – Game controller icon mixed with a price tag.
*   **Slide 3**: "Own Your Shop" – 3D isometric shopfront.
*   **Controls**: "Skip" button (top right), "Next" floating button (bottom right) with magnetic hover effect.

## 3. Login / Register (Neon Glass)
*   **Background**: Blurred image of Kathmandu street style.
*   **Card**: Glassmorphism panel centered.
*   **Inputs**: Minimal fields with floating labels. Border glows neon blue when focused.
*   **Social Auth**: "Continue with Google" button with white glass effect.

## 4. Home Feed (For You)
*   **Header**: Sticky top with "Milijuli" logo + Location Pill + Notification Bell (with red dot).
*   **Stories**: Horizontal scroll of Vendor avatars with gradient rings (instagram style).
*   **Chips**: "🔥 For You", "👟 Kicks", "🎮 Tech" horizontal scroll pills.
*   **Grid**: Masonry grid of `ProductCard` components. Infinite scroll.

## 5. Search & Discovery
*   **Search Bar**: Large, pill-shaped input at top. "Search items, brands, or vibes...".
*   **Trending**: Grid of hashtags (#Y2K, #Gorpcore, #Vintage).
*   **Recent**: List of recently viewed items with small thumbnails.

## 6. Product Details (Immersive)
*   **Image**: Takes up top 55% of screen. Parallax effect on scroll.
*   **Sheet**: White/Black bottom sheet overlaps image by -20px. Rounded top corners (`rounded-3xl`).
*   **Floating Price**: Neon pill sticker located at the intersection of Image and Sheet.
*   **Actions**: "Haggle" (Purple/Glass) and "Buy Now" (Neon Green) buttons fixed at bottom.

## 7. Vendor Profile (Social Mall)
*   **Banner**: 16:9 Aspect ratio cover image.
*   **Avatar**: Overlaps banner. Surrounded by theme color ring.
*   **Stats**: Follower count and Rating prominent below bio.
*   **Tabs**: "Shop", "Reviews", "About". Default to Shop grid.

## 8. Vendor Dashboard (Analytics)
*   **Charts**: Dark mode charts (Recharts) showing Revenue (Line) and Orders (Bar).
*   **Widgets**: 2x2 Grid of quick stats (Total Sales, Profile Views).
*   **Toggle**: Switch between "Analytics" and "Customize" mode.

## 9. Vendor Shop Editor
*   **Preview**: Live preview of the shop card.
*   **Inputs**: "Shop Name" input, "Theme Color" circle picker (Pink, Blue, Green, Yellow).
*   **Upload**: "Change Cover" button with camera icon overlay.

## 10. Auction Hall (Live)
*   **Header**: "Live Auctions" with blinking red dot.
*   **Cards**: Landscape cards. Large countdown timer overlay.
*   **Micro-interaction**: Price flashes Green when a new bid comes in (Real-time sim).

## 11. Haggle Chat (Active)
*   **Header**: Vendor info + "Current Offer" sticky header.
*   **Bubbles**: User (Purple Gradient), Vendor (Glass/Gray).
*   **System Msgs**: Centered small pills for "Game Started", "Discount Won".
*   **Input**: "Type offer..." field + "Play Game" button.

## 12. Haggle Games (Overlay)
*   **Modal**: Full screen dim. Center game container (Glassmorphism).
*   **Selector**: Grid of 10 icons.
*   **Game View**: Specific UI for Spin Wheel, Ludo, etc.
*   **Win State**: Confetti explosion + "Claim Reward" button.

## 13. Cart / Checkout (Future)
*   **List**: Swipe-to-delete items.
*   **Summary**: Subtotal, Shipping, Total.
*   **Promo**: "Enter Code" field.

## 14. Payment Selection (Modal)
*   **Type**: Bottom Sheet (Slide up).
*   **Options**: Grid of logos (eSewa, Khalti, FonePay, COD).
*   **Selection**: Selected item gets a Neon Pink border + Checkmark.

## 15. Order Success / WhatsApp Redirect
*   **Visual**: Big animated Checkmark (Green).
*   **Text**: "Redirecting to WhatsApp...".
*   **Note**: "Negotiate safely. Don't send money before confirming."

