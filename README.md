# MASA. — Minimalist Artisanal Food E-Commerce

**Live Demo:** https://reynaldy4699.github.io/masa-kitchen-ecommerce/

A portfolio-grade, minimalist culinary e-commerce web application built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** — featuring continuous living motion, section-by-section morphing backgrounds, interactive shopping bag & checkout, dedicated **User Member Portal** & **Admin Kitchen Console**, and a dual-mode architecture that works **100% standalone on GitHub Pages** while also connecting seamlessly to a **local Node.js REST API**.

## Demo Accounts & Promo Code

Try both roles directly in the Sign In modal (1-click demo buttons included):

| Role | Username | Password | Destination |
| --- | --- | --- | --- |
| **Customer (User)** | `user` | `user` | **Member Portal** — Live 4-step order tracker, order history, 1-click reorder, saved favorites & rewards |
| **Administrator** | `admin` | `admin` | **Admin Kitchen Console** — Live KPI dashboard, real-time order stage management, Menu Manager (Add/Edit Price/Delete dishes) & category analytics |

- **Promo Code**: `MASA20` (20% off your cart total)

## Key Highlights

- **Section-by-Section Morphing Backgrounds**: Smoothly transitions across 7 distinct atmospheres as you scroll (`Atelier Ivory` → `Sage Mist` → `Alabaster Porcelain` → `Dark Terracotta Hearth` → `Oat Ritual` → `Mist Slate` → `Deep Obsidian`), paired with an interactive right-edge atmosphere rail and adaptive dark/light glass navbar.
- **Continuous Living Motion (Beyond Hover)**:
  - Gently levitating hero dish with subtle Ken Burns depth, endless 360° rotating SVG culinary seal, and floating telemetry widgets.
  - Auto-cycling **House Signatures** spotlight with live progress bars and per-dish background tint morphing.
  - Rising wood-fire ember particles, continuously animated delivery pulse track, and dual opposite-direction infinite review marquees.
- **Complete E-Commerce Flow**:
  - Live category filtering (`layoutId` shared pill animations), search, sorting, and saved favorites.
  - Dish customization modal with optional extras, chef notes, and dynamic pricing.
  - Slide-over Kitchen Bag with free-delivery progress bar, promo code (`MASA20`), and animated order confirmation.
- **Role-Based Dashboards (User & Admin)**:
  - **User Portal**: Live 4-step order tracking (`Preparing` → `Wood-Fired Oven` → `On the Way` → `Delivered`), saved dishes, and address preferences.
  - **Admin Console**: Update any order stage in real time, publish new dishes with photo presets, adjust prices (`-$1` / `+$1`), or remove items — synced directly to the live storefront.
- **Dual-Mode Fullstack Ready**:
  - **Static / GitHub Pages Mode**: Works out of the box with `localStorage` persistence when hosted statically.
  - **Local Fullstack Mode**: Run `npm run server` alongside `npm run dev` to connect auth (`scrypt` salted password hashing) and order persistence to the zero-dependency Node.js REST API (`server/index.js`).

## Quick Start

### 1. Frontend Only (GitHub Pages / Static Mode)

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### 2. Fullstack Local Mode (Frontend + Local REST API)

In terminal 1 (Backend API on port `4000`):

```bash
npm run server
```

In terminal 2 (Vite Frontend with `/api` proxy):

```bash
npm run dev
```

The navbar status badge automatically switches to **`Fullstack Live`** once the local API server is detected.

## Deploy to GitHub Pages

1. Push to `main` on GitHub.
2. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the live app automatically.
