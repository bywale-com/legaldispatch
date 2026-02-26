# Vercel Domain Setup for legalshieldpr.com

## Step 1: Deploy to Vercel (if not already done)

### Option A: Via Vercel Dashboard (Easiest)

1. Go to https://vercel.com and sign in
2. Click **"Add New Project"**
3. Import the repository: `bywale-com/legaldispatch`
4. **Configure Project Settings**:
   - **Framework Preset**: Vite
   - **Root Directory**: `web-frontend` ⚠️ **IMPORTANT!**
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)
5. Click **"Deploy"**

### Option B: Via Vercel CLI

```powershell
# Install Vercel CLI (if not already installed)
npm install -g vercel

# Login to Vercel
vercel login

# Navigate to project
cd "C:\Users\Admin\Documents\Wale Omotayo\Companies\LegalDispatch"

# Deploy (first time - follow prompts)
vercel

# For production deployment
vercel --prod
```

## Step 2: Add Custom Domain in Vercel

1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Click on your **LegalDispatch** project
3. Go to **Settings** → **Domains**
4. Click **"Add Domain"**
5. Enter: `legalshieldpr.com`
6. Click **"Add"**

Vercel will show you DNS configuration instructions.

## Step 3: Configure DNS Records

You need to add DNS records at your domain registrar (where you bought `legalshieldpr.com`).

### DNS Records to Add:

Vercel will provide you with specific values, but typically you'll need:

#### Option A: Apex Domain (legalshieldpr.com)

**Type A Record:**
- **Name/Host**: `@` or `legalshieldpr.com`
- **Value**: `76.76.21.21` (Vercel's IP - verify in dashboard)
- **TTL**: `3600` or default

**OR**

**Type CNAME Record:**
- **Name/Host**: `@` or `legalshieldpr.com`
- **Value**: `cname.vercel-dns.com.` (verify in dashboard)
- **TTL**: `3600` or default

#### Option B: WWW Subdomain (www.legalshieldpr.com)

**Type CNAME Record:**
- **Name/Host**: `www`
- **Value**: `cname.vercel-dns.com.` (verify in dashboard)
- **TTL**: `3600` or default

### Common Domain Registrars:

- **Namecheap**: Go to Domain List → Manage → Advanced DNS
- **GoDaddy**: Go to My Products → DNS → Manage DNS
- **Google Domains**: Go to DNS → Custom records
- **Cloudflare**: Go to DNS → Records → Add record

## Step 4: Verify Domain

1. After adding DNS records, wait 5-60 minutes for propagation
2. Go back to Vercel → Settings → Domains
3. Vercel will automatically verify the domain
4. Once verified, you'll see a green checkmark ✅

## Step 5: SSL Certificate

Vercel automatically provisions SSL certificates via Let's Encrypt. Once the domain is verified, HTTPS will be enabled automatically (may take a few minutes).

## Troubleshooting

### Domain not verifying?
- Check DNS propagation: https://dnschecker.org
- Ensure DNS records match exactly what Vercel shows
- Wait up to 24 hours for full propagation
- Check for typos in domain name

### Still using default Vercel URL?
- Make sure domain is added in Vercel dashboard
- Ensure DNS records are correct
- Check domain status in Vercel dashboard

### Need both www and non-www?
- Add both `legalshieldpr.com` and `www.legalshieldpr.com` in Vercel
- Configure redirects in Vercel dashboard (Settings → Domains)

## Quick Reference

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Domain Settings**: Project → Settings → Domains
- **DNS Checker**: https://dnschecker.org
- **Project URL**: Will be `https://legalshieldpr.com` once configured

