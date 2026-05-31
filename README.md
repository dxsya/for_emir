# The Artisan Kiln — Ceramic Tile Order Form

Interactive web-form for ordering handcrafted ceramic tiles. Built with Next.js, TypeScript, Tailwind CSS, and Redux Toolkit.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **State Management:** Redux Toolkit
- **Animations:** Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Shopping Cart** — add/remove tiles, change quantities, dynamic totals
- **Design Tool** (desktop only) — 6×6 interactive grid, place tiles from palette
- **Checkout Form** — validation, multiple payment methods (Credit Card, PayPal, Apple Pay, Bank Transfer)
- **Responsive** — mobile vertical layout / desktop 3-column layout
- **Animations** — Framer Motion for cart and grid interactions

## Business Logic

- `Subtotal` = Σ (Quantity × Price)
- `Shipping` = Free if Subtotal > $500, otherwise $25.00
- `Grand Total` = Subtotal + Shipping

## Project Structure

```
src/
  app/             # Next.js App Router (layout, page, globals.css)
  components/      # UI components (Header, ShoppingCart, DesignTool, OrderSummary, MobileOrderForm)
  store/           # Redux Toolkit (cartSlice, gridSlice, checkoutSlice)
  types/           # TypeScript types
  constants/       # Tile data, constants
```

## Build

```bash
npm run build
npm start
```
# for_emir
