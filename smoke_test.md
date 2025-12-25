
# Milijuli Smoke Test Suite (v1.0)

Perform these manual tests to verify system integrity before the "deploy now" command.

## 1. Authentication Flow
*   [ ] **Launch App**: Verify "Milijuli" splash screen animations.
*   [ ] **Login**: Click "Log In", enter dummy credentials, click "Enter Milijuli".
*   [ ] **Success**: Ensure you land on the Home Feed (`/`).

## 2. Core Navigation
*   [ ] **Tab Switching**: Tap "Auctions", "Cart", "Profile" in the Navbar.
*   [ ] **Active State**: Verify the neon glow active state on the current tab icon.
*   [ ] **Sell Button**: Tap the central "+" FAB. Ensure it opens the `/sell` wizard.

## 3. Product Discovery
*   [ ] **Search**: Tap Search icon (top right). Type "Nike". Verify results appear.
*   [ ] **Product Detail**: Tap any product. Check Image, Title, Price, and Vendor info.
*   [ ] **Vendor Profile**: Tap the vendor name/avatar. Ensure it navigates to `/shop/:id`.

## 4. Gamified Haggling
*   [ ] **Start Chat**: On a product page, click "Haggle".
*   [ ] **Send Message**: Type "Hi". Verify it appears in the chat.
*   [ ] **Play Game**: Click "PLAY FOR DISCOUNT". Select "Spin Wheel".
*   [ ] **Win Condition**: Spin the wheel. If > 0% discount, verify the "Claim" button closes modal and adds system message.
*   [ ] **Ethical Logic**: Verify the vendor response text acknowledges the discount (or caps it if price is too low).

## 5. Buying & Payments
*   [ ] **Add to Cart**: Click "Cart" icon on product page.
*   [ ] **View Cart**: Go to Cart tab. Verify item is listed.
*   [ ] **Checkout**: Click "Checkout All".
*   [ ] **Payment Modal**: Select "eSewa". Verify the border turns green/pink.
*   [ ] **WhatsApp**: Click "Confirm & Chat". Ensure it opens a new tab with `wa.me` URL populated with order details.

## 6. Vendor Tools
*   [ ] **Dashboard**: Go to Profile -> "Go to Shop Dashboard".
*   [ ] **Analytics**: Check if the Bar Chart renders.
*   [ ] **Customization**: Switch to "Customization". Change Theme Color. (Note: Visual change is local state for demo).

## 7. Resilience
*   [ ] **Error Handling**: (Dev only) Intentionally throw an error in console/code. Verify "SYSTEM FAILURE" Glitch screen appears.

---
**Status**: If all checks pass, the build is **100% Ready for Deployment**.
