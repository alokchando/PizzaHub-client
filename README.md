# PizzaHub

A multi-vendor pizza ordering platform where customers browse menus and place orders, vendors manage their menu and incoming orders, and admins oversee the whole marketplace.

PizzaHub is built as a two-part application: this repository is the **client** (Next.js 16 + React 19), and it talks to a separate **server** (Express + MongoDB) that owns the menu, order, and admin data. Authentication, subscriptions, and payments are handled inside the client with Better Auth and Stripe.

## Features

### Public site

- Animated landing page with banner, featured menu items, pizza categories, experience section, and highlight sections.
- Menu browsing with live search and filters for category and location.
- Menu item detail page with vendor info, price, location, and an order form (delivery date and notes).
- Guards against duplicate pending orders for the same item, with the option to cancel a pending order.
- Light and dark theme, responsive layout, and toast notifications.

### Authentication and access

- Email/password sign-up and sign-in with Better Auth.
- Google social sign-in support.
- Role selection at sign-up: **customer**, **vendor**, or **admin**.
- Vendor accounts require a business name and profile image.
- Role-based dashboard protection: customers, vendors, and admins are redirected away from dashboards they do not own.
- Blocked users are rejected at the dashboard level.

### Customer dashboard

- Overview with recent activity and quick links to the menu.
- My Orders with order status and cancellation.
- Account settings.

### Vendor dashboard

- Overview of menu items and orders.
- Add menu items with image upload to ImgBB.
- Manage existing menu items (view, edit, delete).
- View and manage incoming orders.
- Vendor settings.
- Premium subscription purchase through Stripe Checkout, with a dedicated checkout page and success page.

### Admin dashboard

- Platform overview with stats and charts (Recharts).
- Manage users across all roles.
- Manage menu items submitted by vendors, including filters and menu stats.
- Transactions view with premium vendor counts, premium plan price, and payment type breakdown.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.4, React 19.3, TypeScript 5 |
| Styling | Tailwind CSS v4, `tw-animate-css`, `class-variance-authority` |
| UI components | shadcn, `@base-ui/react`, lucide-react |
| Animation | motion |
| Data fetching / state | Next.js App Router, server actions, custom API helpers |
| Database | MongoDB (driver v7) |
| Authentication | Better Auth 1.7 with `@better-auth/mongo-adapter` |
| Payments | Stripe SDK 23, `@stripe/stripe-js` 10 |
| Charts | Recharts 3 |
| Forms and inputs | react-day-picker, input-otp, react-resizable-panels, cmdk |
| Theming | next-themes |
| Notifications | sonner |
| Media | ImgBB upload API |
| Other | date-fns, embla-carousel-react, shiki |
| Linting and formatting | ESLint 9, Prettier 3 with `prettier-plugin-tailwindcss`, `@tailwindcss/postcss` |

## Project Structure

```text
app/
├── api/
│   ├── auth/[...all]/          # Better Auth route handler
│   ├── checkout_sessions/      # Stripe checkout session creation
│   ├── upload/                 # Image upload endpoint
│   └── verify-payment/         # Stripe payment verification
├── checkout/                   # Subscription checkout page
├── dashboard/
│   ├── admin/                  # Admin overview, users, menu items, transactions
│   ├── customer/               # Customer overview, orders, settings
│   ├── vendor/                 # Vendor overview, add/edit items, orders, settings
│   ├── components/             # Sidebar, guard, and role-specific widgets
│   └── layout.tsx
├── menu/                       # Menu listing and item details
├── sign-in/                    # Sign-in page
├── sign-up/                    # Sign-up page with role selection
├── subscription/               # Plans and success page
├── layout.tsx
└── page.tsx                    # Landing page
components/
├── Home/                       # Landing page sections
├── Navbar/                     # Site navigation
├── PizzaHubFooter.tsx
└── ui/                         # Shared UI primitives
lib/
├── actions/                    # Menu server actions
├── menu/                       # Menu API client
├── auth.ts                     # Better Auth server config
├── auth-client.ts              # Better Auth client config
├── mongodb.ts                  # MongoDB connection helper
├── stripe.ts                   # Stripe client
└── utils.ts
hooks/                          # Shared React hooks
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A MongoDB database (local or Atlas)
- The PizzaHub server running (see [Repositories](#repositories))
- Stripe test keys for the subscription flow
- A Google OAuth app if you want social sign-in

### Installation

1. Clone the client repository:

   ```bash
   git clone https://github.com/alokchando/PizzaHub-client.git
   cd PizzaHub-client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and fill in your own values:

   ```env
   BASE_URI=http://localhost:3000
   BETTER_AUTH_SECRET=
   MONGO_URI=
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=
   NEXT_PUBLIC_IMGBB_API_KEY=
   NEXT_PUBLIC_SERVER_URL=http://localhost:3001
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
   STRIPE_SECRET_KEY=
   ```

4. Clone, install, and start the server repository in a separate terminal.

5. Start the client:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

> The client sends menu, order, and admin requests to `NEXT_PUBLIC_SERVER_URL`. It defaults to `http://localhost:3001` in the example above, so make sure the server is running on that port (or update the variable to match).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format TypeScript files with Prettier |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Live Demo

There is no public deployment yet. Run the client and server locally using the steps above.

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Customer | _add later_ | _add later_ |
| Vendor | _add later_ | _add later_ |
| Admin | _add later_ | _add later_ |

## Repositories

- Client: [github.com/alokchando/PizzaHub-client](https://github.com/alokchando/PizzaHub-client)
- Server: [github.com/alokchando/PizzaHub-server](https://github.com/alokchando/PizzaHub-server)

## Contact

For questions or feedback: [hello@pizzahub.com](mailto:hello@pizzahub.com)
