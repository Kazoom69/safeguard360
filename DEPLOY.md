# SafeGuard360 — Production Deployment Guide

## Quick Deploy to Vercel (FREE — Recommended)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "SafeGuard360 production ready"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/safeguard360.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **"Add New Project"**
3. Import your `safeguard360` repo
4. In **Environment Variables**, add:
   - `DATABASE_URL` = your PostgreSQL connection string
5. Click **Deploy**

Your app will be live at `https://safeguard360.vercel.app` (or your custom domain).

---

## Deploy with Docker (Any Cloud Provider)

```bash
# Build the image
docker build -t safeguard360 .

# Run the container
docker run -p 3000:3000 -e DATABASE_URL=your_db_url safeguard360
```

---

## Database Setup

### Option A: Railway (FREE PostgreSQL)
1. Go to [railway.app](https://railway.app)
2. Create project → New → Database → Add PostgreSQL
3. Copy the `DATABASE_URL` from Variables
4. Paste it into Vercel environment variables

### Option B: Render (FREE PostgreSQL)
1. Go to [render.com](https://render.com)
2. Create New → PostgreSQL
3. Copy the External Database URL
4. Paste it into Vercel environment variables

### Option C: Supabase (FREE PostgreSQL)
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database → Connection String
4. Copy the URI and paste into Vercel

---

## After First Deploy

### Push Database Schema
```bash
# Install Drizzle Kit globally
npm install -g drizzle-kit

# Push schema to production database
DATABASE_URL=your_production_db_url npx drizzle-kit push
```

### Seed Production Database
```bash
DATABASE_URL=your_production_db_url npx tsx src/db/seed.ts
```

---

## Custom Domain (Professional)

1. Buy domain: `safeguard360.com` on Namecheap/Cloudflare/GoDaddy (~$12/year)
2. In Vercel: Project Settings → Domains → Add Domain
3. Follow DNS instructions
4. Your app is now at `https://safeguard360.com` permanently

---

## Monitoring & Updates

- Vercel auto-deploys when you push to GitHub
- Database migrations: `npx drizzle-kit push`
- Logs: Vercel Dashboard → Functions
- Analytics: Add Vercel Analytics for free

---

## Support

If deployment fails, check:
1. `DATABASE_URL` is correct and database is accessible
2. Schema has been pushed: `npx drizzle-kit push`
3. Build logs in Vercel dashboard for errors
