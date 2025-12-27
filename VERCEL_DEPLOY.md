# Deploy to Vercel - One-Click Setup

## Quick Deploy Button

Click this button to deploy Kimleng Shop to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fkimleng-shop&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY,NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,STRIPE_SECRET_KEY,STRIPE_WEBHOOK_SECRET,NEXT_PUBLIC_APP_URL&envDescription=Environment%20variables%20needed%20for%20Kimleng%20Shop&envLink=https%3A%2F%2Fgithub.com%2Fyour-username%2Fkimleng-shop%2Fblob%2Fmain%2F.env.example&project-name=kimleng-shop&repository-name=kimleng-shop&demo-title=Kimleng%20Shop&demo-description=Authentic%20Khmer%20Products%20E-commerce&demo-url=https%3A%2F%2Fshop.kimleng.org)

## Manual Deployment Steps

### 1. Prepare Your Repository

\`\`\`bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Kimleng Shop"

# Push to GitHub
git remote add origin https://github.com/your-username/kimleng-shop.git
git branch -M main
git push -u origin main
\`\`\`

### 2. Set Up Supabase (if not done)

1. Create project at [supabase.com](https://supabase.com/dashboard)
2. Run the SQL schema from `supabase/schema.sql`
3. Get your API keys from Project Settings > API

### 3. Set Up Stripe (if not done)

1. Get keys from [dashboard.stripe.com](https://dashboard.stripe.com)
2. You'll add webhook after Vercel deployment

### 4. Deploy to Vercel

#### Option A: Via Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "Add New..." > "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

5. Add Environment Variables:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=(add after webhook setup)

# App URLs
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app

# Optional: Email
RESEND_API_KEY=re_xxxxx
FROM_EMAIL=noreply@kimleng.org

# Optional: Rate Limiting
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-token
\`\`\`

6. Click "Deploy"

#### Option B: Via Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? kimleng-shop
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
# ... add all other env vars

# Deploy to production
vercel --prod
\`\`\`

### 5. Set Up Stripe Webhook (Important!)

After deployment, configure the Stripe webhook:

1. Get your Vercel deployment URL (e.g., `https://kimleng-shop.vercel.app`)

2. Go to [Stripe Dashboard](https://dashboard.stripe.com/webhooks)

3. Click "Add endpoint"

4. **Endpoint URL**: `https://your-app.vercel.app/api/stripe/webhook`

5. **Events to listen to**: Select these events:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`

6. Click "Add endpoint"

7. Copy the **Signing secret** (starts with `whsec_`)

8. Add to Vercel environment variables:
   \`\`\`bash
   vercel env add STRIPE_WEBHOOK_SECRET production
   # Paste the webhook secret
   \`\`\`

9. Redeploy:
   \`\`\`bash
   vercel --prod
   \`\`\`

### 6. Set Up Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Go to Settings > Domains
3. Add your custom domain (e.g., `shop.kimleng.org`)
4. Follow DNS instructions to point your domain to Vercel
5. Update `NEXT_PUBLIC_APP_URL` in environment variables

### 7. Final Checks

✅ Checklist before going live:

- [ ] All environment variables are set (especially production Stripe keys)
- [ ] Stripe webhook is configured and tested
- [ ] Admin user is created in Supabase
- [ ] RLS policies are enabled in Supabase
- [ ] At least one product is added
- [ ] Test checkout flow with real card (small amount)
- [ ] Email notifications are working (if configured)
- [ ] Custom domain is set up (if applicable)
- [ ] SSL certificate is active (Vercel does this automatically)

### 8. Test Your Deployment

\`\`\`bash
# Test homepage
curl https://your-app.vercel.app

# Test API
curl https://your-app.vercel.app/api/products

# Test checkout with Stripe test cards:
# 4242 4242 4242 4242 (success)
# 4000 0000 0000 9995 (declined)
\`\`\`

## Monitoring & Analytics

### Vercel Analytics

Enable in Vercel Dashboard:
- Go to Analytics tab
- Enable Web Analytics
- View real-time traffic and performance

### Vercel Logs

View logs in real-time:
\`\`\`bash
vercel logs your-deployment-url --follow
\`\`\`

### Error Tracking

Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- Posthog for product analytics

## Scaling & Optimization

### Automatic Optimizations (Vercel handles these)

✅ Global CDN
✅ Automatic SSL
✅ Image optimization
✅ Edge caching
✅ Automatic compression

### Manual Optimizations

1. **Enable Vercel Edge Functions** (for faster responses)
2. **Use Vercel KV** for session storage (optional)
3. **Enable ISR** (Incremental Static Regeneration) for product pages
4. **Add Vercel Speed Insights** for performance monitoring

## Troubleshooting

### Build Failures

**Error**: "Module not found"
- Solution: Run `npm install` locally, commit `package-lock.json`

**Error**: "Environment variable not found"
- Solution: Add all required env vars in Vercel dashboard

### Runtime Errors

**Error**: "Can't connect to Supabase"
- Check `NEXT_PUBLIC_SUPABASE_URL` is correct
- Ensure RLS policies allow public access to published products

**Error**: "Stripe webhook failed"
- Verify webhook secret is correct
- Check webhook endpoint URL matches deployment URL
- View webhook logs in Stripe Dashboard

### Performance Issues

- Enable Vercel Analytics to identify bottlenecks
- Use Vercel Edge Config for configuration
- Consider Upstash Redis for caching and rate limiting

## Cost Estimation

### Vercel

- **Hobby**: FREE
  - 100 GB bandwidth/month
  - 100 GB-Hrs serverless function execution
  - Unlimited static requests

- **Pro**: $20/month
  - 1 TB bandwidth
  - 1000 GB-Hrs execution
  - Web Analytics included

### Supabase

- **Free**: $0
  - 500 MB database
  - 1 GB file storage
  - 50,000 monthly active users

- **Pro**: $25/month
  - 8 GB database
  - 100 GB storage
  - 100,000 MAU

### Stripe

- 2.9% + $0.30 per transaction (standard)
- No monthly fees

**Estimated Total for Small Business**:
- Vercel Free + Supabase Free + Stripe fees = **~3% per transaction**
- Can scale to Pro plans as you grow!

## Production Checklist

Before accepting real payments:

- [ ] Switch to Stripe **live mode** keys
- [ ] Test with real (small) transactions
- [ ] Set up proper error alerting
- [ ] Configure backup strategy
- [ ] Set up monitoring
- [ ] Review Stripe account activation requirements
- [ ] Ensure legal pages (terms, privacy) are in place
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit (aim for 90+ score)
- [ ] Set up uptime monitoring

---

**You're now live! 🎉**

Monitor your deployment and enjoy your new e-commerce store!
