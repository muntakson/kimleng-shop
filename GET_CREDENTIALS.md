# How to Get Credentials for Kimleng Shop

This guide will walk you through getting FREE credentials for Supabase and Stripe.

---

## 🗄️ Part 1: Get Supabase Credentials (5 minutes)

Supabase is your database - it's **FREE** for development!

### Step 1: Create Supabase Account

1. **Go to**: https://supabase.com
2. **Click**: "Start your project" (green button)
3. **Sign up with**:
   - GitHub (recommended) OR
   - Email/password

### Step 2: Create a New Project

1. **Click**: "New Project" (green button)
2. **Fill in**:
   - **Name**: `kimleng-shop` (or any name you like)
   - **Database Password**: Choose a STRONG password (save it somewhere!)
   - **Region**: Choose closest to Cambodia (e.g., Singapore `ap-southeast-1`)
   - **Pricing Plan**: Select **FREE** (no credit card needed!)

3. **Click**: "Create new project"
4. **Wait**: 2-3 minutes while your database is being set up ☕

### Step 3: Get Your API Keys

Once your project is ready:

1. **Click**: Settings (⚙️ icon on left sidebar)
2. **Click**: "API" under Project Settings
3. **You'll see**:

```
Project URL
https://abcdefghijklmnop.supabase.co
                                      ⬅️ Copy this!

Project API keys

anon/public
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
                                      ⬅️ Copy this!

service_role (secret!)
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
                                      ⬅️ Copy this!
```

4. **Copy these 3 values** - you'll need them!

### Step 4: Deploy Database Schema

1. **Click**: "SQL Editor" on left sidebar
2. **Click**: "New query"
3. **Open** on your server:
   ```bash
   cat /var/www/kimleng/nextjs-shop/supabase/schema.sql
   ```
4. **Copy ALL the SQL code** from schema.sql
5. **Paste** into the Supabase SQL Editor
6. **Click**: "Run" (or press Ctrl+Enter)
7. **Wait** for "Success. No rows returned" message

✅ **Database is ready!**

### Step 5: Create Admin User

1. **Click**: "Authentication" on left sidebar
2. **Click**: "Users" tab
3. **Click**: "Add user" dropdown
4. **Select**: "Create new user"
5. **Fill in**:
   - **Email**: your-email@example.com
   - **Password**: choose a strong password
   - **Auto Confirm User**: ✅ ON
6. **Click**: "Create user"

7. **Now make this user an admin**:
   - **Click**: "Table Editor" on left sidebar
   - **Click**: "profiles" table
   - **Find** your user (by email)
   - **Click** on the row to edit
   - **Change** `role` from `customer` to `admin`
   - **Click**: Save

✅ **Admin user created!**

---

## 💳 Part 2: Get Stripe Credentials (3 minutes)

Stripe handles payments - **FREE** for testing!

### Step 1: Create Stripe Account

1. **Go to**: https://stripe.com
2. **Click**: "Sign in" (top right) → "Create account"
3. **Fill in**:
   - Email
   - Full name
   - Country (select Cambodia or your country)
   - Password
4. **Click**: "Create account"
5. **Verify** your email (check inbox)

### Step 2: Skip Business Details (For Testing)

1. You'll see "Tell us about your business"
2. **Click**: "Skip for now" or "I'll do this later"
   - We're just testing, so you don't need to complete this yet!

### Step 3: Get Test API Keys

1. **Important**: Make sure you're in **TEST MODE**
   - Look at top left corner - should say "Test mode" with a toggle
   - If it says "Live mode", click the toggle to switch to TEST mode

2. **Click**: "Developers" (top right corner)
3. **Click**: "API keys" (left sidebar)
4. **You'll see**:

```
Publishable key (Test)
pk_test_51AbCdEf123456789...
                                      ⬅️ Click "Reveal test key" and copy!

Secret key (Test)
sk_test_51XyZaBc987654321...
                                      ⬅️ Click "Reveal test key" and copy!
```

5. **Copy both keys** - you'll need them!

✅ **Stripe test keys obtained!**

### Step 4: Test Credit Cards

Stripe provides FREE test card numbers:

```
Success Card:
4242 4242 4242 4242
Expiry: Any future date (e.g., 12/25)
CVC: Any 3 digits (e.g., 123)
ZIP: Any 5 digits (e.g., 12345)

Declined Card (for testing):
4000 0000 0000 9995
```

---

## 📝 Part 3: Add Credentials to Your App

Now that you have all the credentials, let's add them!

### Option 1: Edit File Directly

```bash
cd /var/www/kimleng/nextjs-shop
nano .env.local
```

**Replace** these lines:

```env
# REPLACE THESE:
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder-anon-key
SUPABASE_SERVICE_ROLE_KEY=placeholder-service-role-key

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
STRIPE_SECRET_KEY=sk_test_placeholder

# WITH YOUR ACTUAL VALUES:
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51AbCdEf123456789...
STRIPE_SECRET_KEY=sk_test_51XyZaBc987654321...
```

**Save**: Ctrl+X, then Y, then Enter

### Option 2: Use the Automated Script

```bash
cd /var/www/kimleng/nextjs-shop
./scripts/setup-supabase.sh
```

The script will ask for each credential and create the file for you!

---

## ✅ Verify Credentials Work

Test if everything is set up correctly:

```bash
cd /var/www/kimleng/nextjs-shop

# Start development server
PORT=3012 npm run dev
```

**Open in browser**: http://localhost:3012

### You should see:
- ✅ Homepage loads
- ✅ No "Can't connect to Supabase" errors
- ✅ Can create an account
- ✅ Can login at `/admin` with your admin email

---

## 🎯 Quick Reference

### Supabase Dashboard Links
- **Main Dashboard**: https://supabase.com/dashboard
- **SQL Editor**: https://supabase.com/dashboard/project/YOUR-PROJECT/sql
- **Table Editor**: https://supabase.com/dashboard/project/YOUR-PROJECT/editor
- **API Settings**: https://supabase.com/dashboard/project/YOUR-PROJECT/settings/api
- **Auth Users**: https://supabase.com/dashboard/project/YOUR-PROJECT/auth/users

### Stripe Dashboard Links
- **Main Dashboard**: https://dashboard.stripe.com
- **API Keys**: https://dashboard.stripe.com/test/apikeys
- **Webhooks**: https://dashboard.stripe.com/test/webhooks
- **Payments**: https://dashboard.stripe.com/test/payments
- **Test Cards**: https://stripe.com/docs/testing

---

## 🆘 Troubleshooting

### "I can't find my Supabase project URL"
1. Go to https://supabase.com/dashboard
2. Click on your project
3. Click Settings (⚙️) → API
4. It's at the top under "Config" → "URL"

### "I can't find my Stripe API keys"
1. Make sure you're in TEST mode (toggle at top left)
2. Click "Developers" (top right)
3. Click "API keys" on left sidebar
4. Click "Reveal test key" buttons

### "My admin login doesn't work"
1. Check you set the user role to 'admin' in Supabase profiles table
2. Go to: https://supabase.com/dashboard → Table Editor → profiles
3. Find your user and change role to 'admin'
4. Logout and login again

### "Stripe payments don't work"
1. Make sure you're using TEST mode keys (start with pk_test_ and sk_test_)
2. Use test card: 4242 4242 4242 4242
3. Check Stripe webhook is set up (optional for local dev)

---

## 💰 Costs

**Both services are FREE for development!**

### Supabase Free Tier:
- ✅ 500 MB database
- ✅ 1 GB file storage
- ✅ 50,000 monthly active users
- ✅ Unlimited API requests

### Stripe:
- ✅ FREE to test
- ✅ No monthly fees
- ✅ Only pay when you process REAL payments (2.9% + $0.30 per transaction)
- ✅ Test mode is 100% free forever

---

## 🎉 You're Done!

Once you've:
1. ✅ Created Supabase account
2. ✅ Deployed database schema
3. ✅ Created admin user
4. ✅ Got Stripe test keys
5. ✅ Added all credentials to `.env.local`

**You can start your app!**

```bash
cd /var/www/kimleng/nextjs-shop
PORT=3012 npm run dev
```

**Open**: http://localhost:3012

**Admin**: http://localhost:3012/admin

---

**Need more help?** Check:
- `DEPLOYMENT_INSTRUCTIONS.md` - Complete deployment guide
- `QUICKSTART.md` - 15-minute quickstart
- Supabase Docs: https://supabase.com/docs
- Stripe Docs: https://stripe.com/docs
