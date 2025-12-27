#!/bin/bash

# Kimleng Shop - Supabase Setup Script
# This script helps you set up a new Supabase project for Kimleng Shop

set -e

echo "🎉 Kimleng Shop - Supabase Setup"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo -e "${YELLOW}⚠️  Supabase CLI not found!${NC}"
    echo "Installing Supabase CLI..."
    npm install -g supabase
fi

echo -e "${BLUE}📋 Follow these steps to set up your Supabase project:${NC}"
echo ""

echo "1. Create a new Supabase project:"
echo "   • Go to https://supabase.com/dashboard"
echo "   • Click 'New Project'"
echo "   • Enter project name: kimleng-shop"
echo "   • Choose a strong database password"
echo "   • Select region closest to your users"
echo ""

read -p "Press Enter when you've created your project..."

echo ""
echo "2. Get your project credentials:"
echo "   • Go to Project Settings > API"
echo "   • Copy Project URL"
echo "   • Copy anon/public key"
echo "   • Copy service_role key (keep this secret!)"
echo ""

# Prompt for Supabase credentials
read -p "Enter your Supabase Project URL: " SUPABASE_URL
read -p "Enter your Supabase Anon Key: " SUPABASE_ANON_KEY
read -sp "Enter your Supabase Service Role Key: " SUPABASE_SERVICE_ROLE_KEY
echo ""

# Create .env.local file
echo ""
echo -e "${BLUE}📝 Creating .env.local file...${NC}"

cat > .env.local << EOF
# Supabase
NEXT_PUBLIC_SUPABASE_URL=$SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_ROLE_KEY

# Stripe (you'll add these later)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXT_PUBLIC_ADMIN_URL=http://localhost:3002/admin

# Email (Resend) - Optional
RESEND_API_KEY=re_xxx
FROM_EMAIL=noreply@kimleng.org

# Upstash Redis (for rate limiting) - Optional
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# reCAPTCHA - Optional
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=
EOF

echo -e "${GREEN}✅ .env.local file created!${NC}"

# Deploy database schema
echo ""
echo -e "${BLUE}🗄️  Deploying database schema...${NC}"
echo "   • Go to SQL Editor in your Supabase dashboard"
echo "   • Copy the contents of supabase/schema.sql"
echo "   • Paste and run the SQL in the editor"
echo ""

read -p "Press Enter when you've run the schema..."

# Create admin user
echo ""
echo -e "${BLUE}👤 Creating admin user...${NC}"
echo ""
echo "To create an admin user:"
echo "1. Go to Authentication > Users in Supabase dashboard"
echo "2. Click 'Add User' > 'Create new user'"
echo "3. Enter email and password"
echo "4. After creating, go to Table Editor > profiles"
echo "5. Find the user and set role = 'admin'"
echo ""

read -p "Press Enter when you've created the admin user..."

# Final steps
echo ""
echo -e "${GREEN}🎉 Supabase setup complete!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "1. Set up Stripe (see DEPLOYMENT.md)"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Visit http://localhost:3002"
echo "4. Log in with your admin credentials"
echo ""
echo -e "${YELLOW}⚠️  Remember to:${NC}"
echo "• Never commit .env.local to git"
echo "• Use different keys for production"
echo "• Enable Row Level Security (RLS) policies"
echo "• Set up Stripe webhooks before going live"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
