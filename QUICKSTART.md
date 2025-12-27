# Kimleng Shop - Quick Start Guide

Get your e-commerce store up and running in **15 minutes**! 🚀

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works!)
- A Stripe account (test mode is fine for development)
- Git installed

## Step 1: Clone and Install (2 minutes)

\`\`\`bash
# Clone the repository
git clone <your-repo-url> kimleng-shop
cd kimleng-shop

# Install dependencies
npm install
\`\`\`

## Step 2: Set Up Supabase (5 minutes)

### Option A: Automated Setup (Recommended)

\`\`\`bash
# Run the setup script
chmod +x scripts/setup-supabase.sh
./scripts/setup-supabase.sh
\`\`\`

The script will guide you through creating a Supabase project and setting up your environment.

### Option B: Manual Setup

1. **Create Supabase Project**
   - Go to [supabase.com/dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Name it "kimleng-shop"
   - Choose a region and set a database password

2. **Deploy Database Schema**
   - Go to SQL Editor in Supabase dashboard
   - Copy contents of `supabase/schema.sql`
   - Paste and run in SQL Editor

3. **Get API Keys**
   - Go to Project Settings > API
   - Copy Project URL and API keys

4. **Create Environment File**

\`\`\`bash
# Copy the example file
cp .env.example .env.local

# Edit with your credentials
nano .env.local
\`\`\`

Add your Supabase credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
\`\`\`

## Step 3: Set Up Stripe (3 minutes)

1. **Get Stripe Keys**
   - Go to [dashboard.stripe.com](https://dashboard.stripe.com)
   - Get your test API keys from Developers > API keys

2. **Add to Environment**

\`\`\`env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
\`\`\`

3. **Set Up Webhook** (can do this later)
   - For local development, install Stripe CLI: `npm install -g stripe`
   - Run: `stripe listen --forward-to localhost:3002/api/stripe/webhook`
   - Copy the webhook secret to `.env.local`

\`\`\`env
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
\`\`\`

## Step 4: Create Admin User (2 minutes)

1. Go to Supabase Authentication > Users
2. Click "Add User" > "Create new user"
3. Enter email and password
4. After creating, go to Table Editor > profiles
5. Find your user and set `role` = `'admin'`

## Step 5: Run the App! (1 minute)

\`\`\`bash
# Start development server
npm run dev
\`\`\`

Visit [http://localhost:3002](http://localhost:3002)

## Step 6: Add Your First Product (2 minutes)

1. Log in with your admin credentials
2. Go to `/admin/products`
3. Click "Add Product"
4. Fill in product details:
   - Name, Description, Price
   - Category, Stock quantity
   - Image URL (use any image URL for now)
5. Click "Save Product"

## 🎉 You're Done!

Your shop is now running! Here's what you can do:

- **Shop Page**: Browse and add products to cart
- **Admin Dashboard**: Manage products, orders, customers
- **Test Checkout**: Use Stripe test card `4242 4242 4242 4242`

## Next Steps

- [ ] Customize colors in `app/globals.css`
- [ ] Add your logo to `public/`
- [ ] Set up email notifications (optional)
- [ ] Deploy to Vercel (see DEPLOYMENT.md)
- [ ] Switch to production Stripe keys when ready

## Troubleshooting

### "Can't connect to Supabase"
- Check your NEXT_PUBLIC_SUPABASE_URL in .env.local
- Ensure schema was deployed correctly
- Check Supabase project is active

### "No products showing"
- Make sure products are marked as "published"
- Check products have stock > 0
- Verify RLS policies are enabled

### "Admin page shows 'Access Denied'"
- Check user role in profiles table is 'admin'
- Log out and log back in
- Clear browser cookies

## Need Help?

- 📖 Read the full README.md for detailed documentation
- 🐛 Check COMPLETE_SYSTEM_OVERVIEW.md for architecture details
- 🚀 See DEPLOYMENT.md for production deployment

---

**Happy Selling! 🛍️**
