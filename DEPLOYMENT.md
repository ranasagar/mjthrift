
# 🚀 Milijuli Deployment Guide

This guide covers how to run Milijuli locally, deploy it to the cloud using Vercel (free), and prepare it for real-world usage with Supabase.

---

## 🏗️ 1. Local Development (Run on Device)

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18 or higher)
*   [Git](https://git-scm.com/)

### Steps
1.  **Clone & Install**
    ```bash
    git clone https://github.com/your-username/milijuli.git
    cd milijuli
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```
    This will start the app at `http://localhost:5173`.

3.  **Test on Mobile Device**
    *   Ensure your phone and computer are on the same Wi-Fi.
    *   Find your computer's local IP (e.g., `192.168.1.5`).
    *   Open your phone browser and go to `http://192.168.1.5:5173`.

---

## ☁️ 2. Deploy to Vercel (Free Hosting)

Vercel is the easiest way to host React apps for free. It supports PWAs automatically.

### Option A: Via Vercel Dashboard (Recommended)
1.  Push your code to **GitHub**.
2.  Go to [Vercel.com](https://vercel.com) and Sign Up.
3.  Click **"Add New..."** -> **"Project"**.
4.  Import your `milijuli` repository.
5.  **Build Settings**:
    *   Framework Preset: `Vite`
    *   Root Directory: `./` (default)
6.  **Environment Variables**:
    *   Add `API_KEY` (Your Gemini API Key).
7.  Click **Deploy**.

### Option B: Via Command Line
1.  Install Vercel CLI: `npm i -g vercel`
2.  Run: `vercel`
3.  Follow the prompts (accept defaults).

---

## 📲 3. "Real World" Installation (PWA)

Milijuli is a **Progressive Web App (PWA)**. Users can install it directly from the browser without an App Store.

1.  Open your deployed link (e.g., `https://milijuli.vercel.app`) on mobile Chrome/Safari.
2.  **Android**: Tap the "Install App" banner at the bottom or `⋮ Menu -> Install App`.
3.  **iOS**: Tap `Share Icon -> Add to Home Screen`.
4.  **Launch**: Open the app from the home screen.
    *   *Note: The Landing Page is automatically skipped when launched this way.*

---

## 🗄️ 4. Backend Migration (Supabase)

Currently, Milijuli uses `localStorage` (mock database) so it works instantly for demos. To make it multi-user capable (Real World), connect it to Supabase.

### 1. Setup Supabase
1.  Go to [supabase.com](https://supabase.com) -> New Project.
2.  Go to **SQL Editor** and run the schema from `backend_specs.md`.

### 2. Connect Frontend
1.  Install client: `npm install @supabase/supabase-js`
2.  Create `services/supabaseClient.ts`:
    ```typescript
    import { createClient } from '@supabase/supabase-js'
    const supabaseUrl = 'YOUR_SUPABASE_URL'
    const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'
    export const supabase = createClient(supabaseUrl, supabaseKey)
    ```

### 3. Replace Storage Service
Edit `services/storage.ts` to fetch from Supabase instead of LocalStorage.

**Example: Replacing Products**
```typescript
// Old (Local)
getProducts: () => JSON.parse(localStorage.getItem('products') || '[]'),

// New (Supabase)
getProducts: async () => {
  const { data, error } = await supabase.from('products').select('*');
  return data || [];
}
```

Repeat this pattern for `Vendors`, `Orders`, and `Users`.

---

## ✅ Deployment Checklist
- [ ] **Manifest**: Verify `manifest.json` exists for PWA install.
- [ ] **API Keys**: Ensure Gemini API Key is set in Vercel Environment Variables.
- [ ] **Build**: Run `npm run build` locally to ensure no errors.
- [ ] **Mobile Test**: Verify "Add to Home Screen" works on iOS and Android.
