# Kimleng Shop - E-commerce Platform

Modern e-commerce platform for selling traditional Cambodian products, built with Next.js 15, Supabase, and Stripe.

## Features

### Customer Features
- Browse products with search and category filters
- Product detail pages with image galleries
- Shopping cart with persistent state
- Guest and authenticated checkout
- User account management
- Order history and tracking

### Admin Dashboard ✅ **NEW!**
- **Product Management** - Full CRUD operations with image uploads
- **Order Management** - Process orders, update status, add tracking
- **Print Delivery Orders** - Professional printable delivery slips
- **Customer Database** - View customers, orders, and spending
- **Sales Reports** - Analytics with daily/weekly/monthly/yearly views
- **Export to CSV** - Download reports for Excel/accounting
- **Site Content Editor** - Manage hero, banners, announcements
- **Settings** - Configure shipping, payments, notifications

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Forms**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Stripe account

### 1. Install Dependencies

\`\`\`bash
cd /var/www/kimleng/nextjs-shop
npm install
\`\`\`

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from \`supabase/schema.sql\`
3. Copy your project URL and anon key

### 3. Setup Stripe

1. Create account at [stripe.com](https://stripe.com)
2. Get your test API keys from Dashboard
3. Setup webhook endpoint: \`https://shop.kimleng.org/api/stripe/webhook\`
4. Copy webhook secret

### 4. Environment Variables

Create \`.env.local\` file:

\`\`\`bash
# Copy from .env.example
cp .env.example .env.local
\`\`\`

Fill in your credentials:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# App URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_URL=http://localhost:3000/admin
\`\`\`

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Create Admin User

After signing up, manually update your profile role in Supabase:

\`\`\`sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'your-email@example.com';
\`\`\`

### 7. Access Admin Dashboard

1. Login at `/auth/login` with your admin account
2. You'll be automatically redirected to `/admin/dashboard`
3. See **ADMIN_QUICKSTART.md** for detailed admin guide

**Quick Admin Tour:**
- `/admin/dashboard` - Overview with stats and quick actions
- `/admin/products` - Add/edit/delete products
- `/admin/orders` - Process orders, print delivery slips
- `/admin/customers` - View customer database
- `/admin/reports` - Sales analytics and CSV export
- `/admin/content` - Edit site hero and banners
- `/admin/settings` - Configure store settings

## Project Structure

\`\`\`
nextjs-shop/
├── app/
│   ├── (public)/           # Public routes
│   │   ├── products/       # Product pages
│   │   └── cart/           # Shopping cart
│   ├── admin/              # Admin dashboard ✅
│   │   ├── dashboard/      # Overview page
│   │   ├── products/       # Product management
│   │   ├── orders/         # Order management
│   │   ├── customers/      # Customer database
│   │   ├── reports/        # Sales analytics
│   │   ├── content/        # Site content editor
│   │   └── settings/       # Store settings
│   ├── auth/               # Authentication pages
│   ├── api/                # API routes
│   │   ├── products/       # Product CRUD
│   │   ├── orders/         # Order management
│   │   ├── content/        # Site content
│   │   └── stripe/         # Stripe integration
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── products/           # Product components
│   ├── auth/               # Auth components
│   ├── admin/              # Admin components
│   │   ├── AdminSidebar    # Navigation sidebar
│   │   ├── AdminHeader     # Top header
│   │   ├── ProductDialog   # Product form
│   │   └── OrderDialog     # Order details
│   └── ui/                 # Reusable UI components
│       ├── button          # Button component
│       ├── card            # Card component
│       ├── table           # Table component
│       └── ...             # Other shadcn components
├── lib/
│   ├── supabase/           # Supabase clients
│   ├── stripe/             # Stripe utilities
│   └── utils.ts            # Helper functions
├── hooks/
│   ├── useAuth.ts          # Authentication hook
│   └── useCart.ts          # Shopping cart hook
├── types/
│   ├── database.ts         # Database types
│   └── index.ts            # App types
├── supabase/
│   └── schema.sql          # Database schema
└── middleware.ts           # Auth middleware
\`\`\`

## Database Schema

### Tables
- **profiles**: User profiles with roles
- **products**: Product catalog
- **categories**: Product categories
- **orders**: Customer orders
- **order_items**: Order line items
- **customers**: Guest customer tracking
- **site_content**: CMS for hero/banners
- **sales_reports**: Analytics data

### Row Level Security (RLS)
- Public read access for published products
- Admin-only write access for products/orders
- Users can only see their own orders

## API Routes

### Products
- `GET /api/products` - List products (with filters)
- `POST /api/products` - Create product (admin)
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Orders
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get order with items
- `PUT /api/orders/[id]` - Update order (admin)

### Content
- `GET /api/content` - Get site content
- `PUT /api/content` - Update content (admin)

### Stripe
- `POST /api/stripe/create-payment-intent` - Create payment
- `POST /api/stripe/webhook` - Handle webhooks

## Deployment

### Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Self-Hosted (Nginx)

\`\`\`bash
# Build
npm run build

# Start with PM2
pm2 start npm --name "kimleng-shop" -- start

# Configure nginx
# See DEPLOYMENT.md for full config
\`\`\`

## Documentation

### Quick Start Guides
- **README.md** (this file) - Complete setup and overview
- **ADMIN_QUICKSTART.md** - Admin dashboard guide for daily use
- **DEPLOYMENT.md** - Production deployment instructions
- **IMPLEMENTATION_SUMMARY.md** - Turn 1 features (backend + public shop)
- **TURN2_ADMIN_COMPLETE.md** - Turn 2 features (admin dashboard)

### Key Features by Version
- **Turn 1**: Backend API, Database, Auth, Public Shop, Cart
- **Turn 2**: Admin Dashboard, Product Management, Order Processing, Reports ✅

### API Documentation
See individual files in `/app/api` for endpoint documentation:
- Products: `/api/products` - CRUD operations
- Orders: `/api/orders` - Order management
- Content: `/api/content` - Site content CMS
- Stripe: `/api/stripe` - Payment integration

## Future Enhancements

Potential features for future development:
- **Image Upload** - Direct Supabase Storage integration
- **Email Notifications** - Order confirmations via Resend
- **Bulk Actions** - Multi-select and batch operations
- **Advanced Analytics** - Charts and graphs with Recharts
- **Discount Codes** - Coupon system with rules
- **Reviews & Ratings** - Product reviews
- **Multi-currency** - Support for KHR and other currencies
- **Mobile App** - React Native admin companion app

## License

MIT

## Support

For issues or questions, contact: info@kimleng.org
