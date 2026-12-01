# Vlisco Checkout, Authentication & Order Flow — Implementation Plan

## Status
- [x] Research complete — existing codebase fully analyzed
- [x] Phase 1 complete — cart + checkout route pages created + CSS layout classes added to styles.css

---

## Part 1: Route Page Files (`src/app/`)

| # | Route | File | Status |
|---|-------|------|--------|
| [x] | `/login` | `src/app/login/page.tsx` | — |
| [x] | `/register` | `src/app/register/page.tsx` | — |
| [x] | `/forgot-password` | `src/app/forgot-password/page.tsx` | — |
| [x] | `/reset-password` | `src/app/reset-password/page.tsx` | — |
| [x] | `/cart` | `src/app/cart/page.tsx` | — |
| [x] | `/checkout/information` | `src/app/checkout/information/page.tsx` | — |
| [x] | `/checkout/delivery` | `src/app/checkout/delivery/page.tsx` | — |
| [x] | `/checkout/shipping` | `src/app/checkout/shipping/page.tsx` | — |
| [x] | `/checkout/payment` | `src/app/checkout/payment/page.tsx` | — |
| [x] | `/checkout/review` | `src/app/checkout/review/page.tsx` | — |
| [x] | `/checkout/success` | `src/app/checkout/success/page.tsx` | — |
| [x] | `/account` | `src/app/account/page.tsx` | — |
| [x] | `/account/profile` | `src/app/account/profile/page.tsx` | — |
| [x] | `/account/addresses` | `src/app/account/addresses/page.tsx` | — |
| [x] | `/account/orders` | `src/app/account/orders/page.tsx` | — |
| [x] | `/account/orders/[orderId]` | `src/app/account/orders/[orderId]/page.tsx` | — |

---

## Part 2: New Components (`src/components/vlisco/`)

| # | Component | File | Status |
|---|-----------|------|--------|
| [ ] | Checkout page layout | `checkout-page-layout.tsx` | — |
| [ ] | Auth page layout | `auth-page-layout.tsx` | — |
| [ ] | Order summary sidebar | `order-summary-sidebar.tsx` | — |

---

## Part 3: Refactored Existing Components

| # | Component | File | Changes | Status |
|---|-----------|------|---------|--------|
| [ ] | `shopping-flow.tsx` | `CartPage`, `CheckoutPage`, `OrderPage` | Export standalone full-page variants; react-hook-form + zod validation | — |
| [ ] | `auth-pages.tsx` | `AuthPage` | Full-page layout instead of Dialog panel | — |
| [ ] | `account-pages.tsx` | `AccountPage` | Full-page views: overview, profile, addresses, orders | — |
| [ ] | `site-shell.tsx` | Header/Panels | Reverted to original overlay behavior (bag panel, account dialog) — no nav link changes | — |

---

## Part 4: Library Updates

| # | File | Changes | Status |
|---|------|---------|--------|
| [ ] | `src/lib/checkout.ts` | Add `getOrderById` helper; keep existing totals/validation | — |

---

## Checkout Flow Structure

### Step 1 — Customer Information (`/checkout/information`)
- Email, first name, last name, phone
- Login prompt for existing customers
- Create account option (`/register`)
- Continue as guest option
- Prefill if logged in

### Step 2 — Delivery Address (`/checkout/delivery`)
- Country, first name, last name, company (optional)
- Address line 1, line 2 (optional), city, state/region, postal code
- Phone, delivery instructions (optional)
- Save address option (logged-in users only)
- Validation, back button, continue to shipping

### Step 3 — Shipping Method (`/checkout/shipping`)
- Standard ($8, 5–7 days), Express ($18, 2–3 days), Premium ($30, 1–2 days)
- Selectable cards with name, timeframe, price, description
- Delivery address summary, back button, continue to payment

### Step 4 — Payment Method (`/checkout/payment`)
- Credit/Debit Card, PayPal
- Card fields: cardholder name, card number, expiry, CVV
- Billing address same as delivery / different billing address
- No real card storage or processing

### Step 5 — Order Review (`/checkout/review`)
- Customer info, delivery address, shipping method, payment method
- Order items with images, names, codes, quantities, unit prices, subtotals
- Order summary: subtotal, shipping, discount, tax, total
- Edit links for all sections
- Place demo order button (prevents duplicate submission)

### Order Confirmation (`/checkout/success`)
- Success indicator, thank-you heading, order number (`VLS-XXXXXX`)
- Order confirmation message, customer email, order summary
- Purchased items, delivery address, shipping method, payment summary
- Estimated delivery date, continue shopping CTA, view order details CTA

### Order Details (`/account/orders/[orderId]`)
- Order number, date, status
- Purchased products with images, quantities, price breakdown
- Shipping details, payment summary, delivery address
- Tracking placeholder, continue shopping

---

## Design & Integration Constraints

- [ ] No redesign of existing homepage, product pages, or collection pages
- [ ] No changes to existing Vlisco design system (`src/styles.css`)
- [ ] No replacement of existing product images
- [ ] No removal of existing functionality
- [ ] Guest checkout preserved (no forced account creation)
- [ ] All auth/payment flows explicitly labelled as demo/simulated
- [ ] No real credentials saved, no real payments processed
- [ ] Google sign-in UI clearly marked as simulated/not connected
- [ ] Cart state persists via `localStorage` across navigation/refresh
- [ ] Checkout draft persists via `sessionStorage`
- [ ] All forms validated (required fields, email format, password rules, terms)
- [ ] Back navigation preserves entered information
- [ ] Empty cart and error states handled
- [ ] All buttons functional (no dead-end navigation)

---

## Execution Order

1. Create cart route page (`/cart`)
2. Create checkout route pages (`/checkout/*`)
3. Create auth route pages (`/login`, `/register`, `/forgot-password`, `/reset-password`)
4. Create account route pages (`/account/*`)
5. Create shared layout components
6. Refactor existing `shopping-flow.tsx`, `auth-pages.tsx`, `account-pages.tsx`
7. Update `site-shell.tsx` navigation
8. Run lint, typecheck, and build

---

## Verification Steps

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` (tsc) passes
- [ ] `npm run build` succeeds
- [ ] Cart add/update/remove works from product pages
- [ ] Full checkout flow completes as guest
- [ ] Full checkout flow completes as logged-in user
- [ ] Order confirmation displays correct order number and details
- [ ] Order details page accessible via `/account/orders/[orderId]`
- [ ] Back navigation between checkout steps preserves data
- [ ] Responsive on mobile and desktop