# Admin Dashboard Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Supabase project configured (see README.md)
- Environment variables set up (.env.local)
- Dependencies installed (`npm install`)
- Admin user created in database

### 1. Create Your First Admin User

After signing up through the frontend, run this SQL in Supabase:

\`\`\`sql
-- Replace with your email
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'your-email@example.com';
\`\`\`

### 2. Access the Admin Dashboard

1. Start dev server: `npm run dev`
2. Open: `http://localhost:3000/auth/login`
3. Login with your admin account
4. You'll be redirected to `/admin/dashboard`

---

## 📋 Admin Features Overview

### Dashboard (`/admin/dashboard`)
**What you see:**
- Total revenue, orders, products, customers
- Quick action cards
- Recent orders list

**What you can do:**
- Get overview of store performance
- Quick access to common tasks
- Monitor pending orders

### Products (`/admin/products`)
**What you see:**
- All products in searchable table
- Product images, prices, stock levels
- Published/draft status

**What you can do:**
- ➕ Add new product
- ✏️ Edit product details
- 🗑️ Delete products
- 👁️ Publish/unpublish products
- 🔍 Search products by name

**How to add a product:**
1. Click "Add Product" button
2. Fill in required fields:
   - Product name (required)
   - Price (required)
   - Category (required)
   - Stock quantity (required)
3. Optional fields:
   - Description
   - Compare at price (for discounts)
   - Image URL
   - Featured checkbox
4. Click "Create Product"

### Orders (`/admin/orders`)
**What you see:**
- All orders with customer details
- Order status and payment status
- Total amounts

**What you can do:**
- Filter by status (pending, processing, shipped, delivered, cancelled)
- View full order details
- Update order status
- Add tracking numbers
- Add internal admin notes
- 🖨️ Print delivery orders

**How to process an order:**
1. Click eye icon on order
2. Review order details
3. Change status to "Processing"
4. Add tracking number (optional)
5. Add admin notes (optional)
6. Click "Save Changes"
7. Print delivery order if needed

### Customers (`/admin/customers`)
**What you see:**
- Customer database
- Total orders and spending per customer
- Contact information

**What you can do:**
- Search customers by name/email
- View customer stats
- See total revenue from all customers

### Reports (`/admin/reports`)
**What you see:**
- Sales metrics by period
- Order status breakdown
- Payment method analysis

**What you can do:**
- View daily/weekly/monthly/yearly reports
- Export data to CSV
- Analyze sales trends

**How to export reports:**
1. Select period (daily/weekly/monthly/yearly)
2. Click "Export CSV"
3. File downloads automatically
4. Open in Excel or Google Sheets

### Site Content (`/admin/content`)
**What you see:**
- Site content sections (hero, announcements, etc.)
- Live preview of changes

**What you can do:**
- Edit hero section text
- Update banners and announcements
- Change call-to-action buttons
- Preview changes before saving

**How to update hero section:**
1. Select "Hero" section
2. Edit title, subtitle, content
3. Add CTA text and link
4. Toggle active/inactive
5. Preview changes
6. Click "Save Changes"
7. Click "Preview Site" to see live

### Settings (`/admin/settings`)
**What you see:**
- Store information
- Shipping settings
- Payment methods
- Email notifications

**What you can do:**
- Update store details
- Configure shipping costs
- Enable/disable payment methods
- Manage email notifications

---

## 🎨 UI Elements Guide

### Status Badges
- **Yellow**: Pending, Warning
- **Blue**: Processing
- **Purple**: Shipped
- **Green**: Delivered, Success, Published
- **Red**: Cancelled, Failed, Error
- **Gray**: Draft, Inactive

### Action Icons
- 👁️ **Eye**: View details or publish
- 🚫 **Eye-off**: Unpublish/hide
- ✏️ **Pencil**: Edit
- 🗑️ **Trash**: Delete
- 🖨️ **Printer**: Print

### Buttons
- **Red**: Primary action (Save, Create, etc.)
- **Gold**: Secondary action
- **Outline**: Cancel, neutral actions
- **Ghost**: Icon-only actions

---

## 📊 Common Workflows

### Morning Routine (Check New Orders)
1. Login to admin
2. Dashboard shows pending orders count
3. Click "View Pending Orders" or go to Orders
4. Process each pending order:
   - Review details
   - Update to "Processing"
   - Add tracking number
   - Print delivery order
5. Check Reports for yesterday's sales

### Weekly Tasks
1. Review customer database
2. Check inventory levels (Products page)
3. Update featured products if needed
4. Review weekly sales report
5. Export data for accounting

### Monthly Tasks
1. Generate monthly sales report
2. Export CSV for records
3. Update site content (seasonal promotions)
4. Review customer spending patterns
5. Plan inventory restocking

---

## 🔧 Troubleshooting

### Can't Login to Admin
**Problem**: Redirected to homepage after login

**Solution**:
\`\`\`sql
-- Check your role in Supabase
SELECT id, email, role FROM public.profiles WHERE email = 'your-email@example.com';

-- If role is 'customer', update it:
UPDATE public.profiles SET role = 'admin' WHERE email = 'your-email@example.com';
\`\`\`

### Products Not Showing
**Problem**: No products appear in list

**Causes**:
1. No products created yet → Click "Add Product"
2. All products unpublished → Check eye icon to publish
3. Search filter active → Clear search box

### Orders Not Loading
**Problem**: "No orders found" message

**Causes**:
1. No orders placed yet → Create test order from shop
2. Status filter active → Click "All" filter button
3. Database connection issue → Check Supabase status

### Print Not Working
**Problem**: Print dialog doesn't open

**Solution**:
1. Check browser pop-up blocker
2. Allow pop-ups for localhost/shop.kimleng.org
3. Try different browser

### CSV Export Empty
**Problem**: Downloaded CSV has no data

**Solution**:
1. Check if orders exist in selected period
2. Try different period (monthly instead of daily)
3. Check browser console for errors

---

## 💡 Pro Tips

### Product Management
- Use descriptive product names for better SEO
- Add compare_at_price to show discounts
- Keep stock updated to avoid overselling
- Use categories consistently
- Featured products appear on homepage

### Order Processing
- Update status promptly for customer satisfaction
- Add tracking numbers when shipped
- Use admin notes for internal communication
- Print delivery orders at end of day
- Filter by status for efficient workflow

### Reports & Analytics
- Export CSV weekly for backup
- Compare periods to spot trends
- Monitor average order value
- Track payment method preferences
- Use data for inventory planning

### Site Content
- Update hero section seasonally
- Keep announcements current
- Test CTAs to improve conversions
- Preview before saving
- Keep content active/inactive organized

---

## 🎯 Best Practices

### Daily
- [ ] Check pending orders
- [ ] Update order statuses
- [ ] Monitor stock levels
- [ ] Respond to customer inquiries

### Weekly
- [ ] Review customer database
- [ ] Export sales report
- [ ] Update featured products
- [ ] Check payment settlements

### Monthly
- [ ] Generate monthly report
- [ ] Backup data (CSV export)
- [ ] Update site content
- [ ] Review analytics
- [ ] Plan promotions

---

## 🆘 Need Help?

### Documentation
- **Setup**: See README.md
- **Deployment**: See DEPLOYMENT.md
- **Features**: See TURN2_ADMIN_COMPLETE.md
- **API**: See individual route files

### Support
- Email: admin@kimleng.org
- Issues: GitHub repository
- Database: Supabase dashboard

---

## 🎉 You're Ready!

You now have a complete admin dashboard to manage your Kimleng Shop. Start by:

1. ✅ Adding your first product
2. ✅ Customizing the hero section
3. ✅ Configuring store settings
4. ✅ Processing test orders

**Happy selling! 🐟**
