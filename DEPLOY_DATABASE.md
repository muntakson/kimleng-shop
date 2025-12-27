# Deploy Database Schema - Quick Guide

## Step-by-Step Instructions

### 1. Open Supabase SQL Editor

1. Go to your Supabase project: **https://klirxjtfiqvybigoabqt.supabase.co**
2. Click **SQL Editor** on the left sidebar
3. Click **"+ New query"** button

### 2. Copy the Schema SQL

On your server, run:

```bash
cat /var/www/kimleng/nextjs-shop/supabase/schema.sql
```

**Or download it to your computer:**
- Path: `/var/www/kimleng/nextjs-shop/supabase/schema.sql`
- Size: 342 lines of SQL

### 3. Paste and Run

1. **Copy ALL 342 lines** from the schema.sql file
2. **Paste** into the Supabase SQL Editor
3. **Click "Run"** (or press Ctrl+Enter)
4. **Wait** for the success message

### 4. Verify Tables Created

After running, you should see:

```
Success. No rows returned.
```

Then check:
1. Click **"Table Editor"** on left sidebar
2. You should see these 8 tables:
   - ✅ profiles
   - ✅ products
   - ✅ categories
   - ✅ orders
   - ✅ order_items
   - ✅ customers
   - ✅ site_content
   - ✅ sales_reports

---

## What the Schema Creates

The schema will create:

### Tables (8 total)
1. **profiles** - User accounts with roles (customer/admin)
2. **products** - Your product catalog
3. **categories** - Product categories
4. **orders** - Customer orders
5. **order_items** - Items in each order
6. **customers** - Guest checkout tracking
7. **site_content** - CMS for homepage/banners
8. **sales_reports** - Analytics data

### Security (RLS Policies)
- ✅ Row Level Security enabled on all tables
- ✅ Public can read published products
- ✅ Only admins can create/update/delete
- ✅ Users can only see their own orders

### Functions
- ✅ Auto-update timestamps
- ✅ Generate order numbers
- ✅ Calculate totals

---

## Troubleshooting

### Error: "relation already exists"
This means the table was already created. **This is OK!** The schema uses `IF NOT EXISTS` so it's safe to run multiple times.

### Error: "permission denied"
Make sure you're logged into the correct Supabase project (klirxjtfiqvybigoabqt).

### Can't find SQL Editor
Look for this icon on the left sidebar: `</>`

---

## ✅ Once Done

After successfully deploying the schema:

1. ✅ Database is ready
2. ⏭️ Create admin user (next step)
3. ⏭️ Start the app

Run:
```bash
PORT=3012 npm run dev
```

Visit: http://localhost:3012
