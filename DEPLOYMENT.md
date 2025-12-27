# Kimleng Shop - Deployment Configuration

## 🌐 Live URLs

- **Primary**: https://shop2.kimleng.org
- **Local**: http://localhost:3012
- **Network**: http://192.168.0.34:3012

## 📋 Deployment Summary

**Date**: December 28, 2025
**Status**: ✅ Successfully Deployed
**Environment**: Development (Next.js dev server)

## 🔧 Technical Configuration

### Application
- **Framework**: Next.js 15.5.9 (App Router)
- **Runtime**: Node.js
- **Process**: next-server (PID: 3568993)
- **Port**: 3012
- **Path**: /var/www/kimleng/nextjs-shop

### Nginx Reverse Proxy
- **Config File**: /etc/nginx/sites-available/shop2.kimleng.org
- **Domain**: shop2.kimleng.org
- **HTTP**: Port 80 (Enabled)
- **HTTPS**: Port 443 (Enabled with SSL/TLS)

### SSL/TLS Configuration
- **Certificate**: Cloudflare Origin Certificate
- **Cert Path**: /var/www/ai4mission/ssl/cloudflare-origin.crt
- **Key Path**: /var/www/ai4mission/ssl/cloudflare-origin.key
- **Protocols**: TLSv1.2, TLSv1.3
- **Mode**: Cloudflare Full SSL (requires HTTPS on origin)

### Database
- **Provider**: Supabase PostgreSQL
- **URL**: https://klirxjtfiqvybigoabqt.supabase.co
- **Connection**: REST API + Realtime
- **Tables**: 8 (profiles, products, categories, orders, order_items, site_content, customers, sales_reports)
- **Admin User**: mtshon@gmail.com (role=admin)

## 🚀 Admin Access

1. **URL**: https://shop2.kimleng.org/admin
2. **Login**: mtshon@gmail.com
3. **Password**: Use the password you created during signup

---

**Deployment Completed**: 2025-12-28
**Version**: Next.js 15 + React 19 + Supabase
