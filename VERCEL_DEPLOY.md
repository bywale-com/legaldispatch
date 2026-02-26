# Vercel Deployment Guide

## Quick Deploy

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**: https://vercel.com
2. **Sign in** with your GitHub account
3. **Click "Add New Project"**
4. **Import** the `bywale-com/legaldispatch` repository
5. **Configure Project Settings**:
   - **Framework Preset**: Vite
   - **Root Directory**: `web-frontend` (IMPORTANT!)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)
6. **Click Deploy**

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```powershell
   vercel login
   ```

3. **Navigate to project root**:
   ```powershell
   cd "C:\Users\Admin\Documents\Wale Omotayo\Companies\LegalDispatch"
   ```

4. **Deploy**:
   ```powershell
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project? **No** (first time)
   - Project name: `legaldispatch` (or your preferred name)
   - Directory: `web-frontend`
   - Override settings? **No** (use vercel.json)

5. **For production deployment**:
   ```powershell
   vercel --prod
   ```

## Important Configuration

### Root Directory
Since your React app is in `web-frontend/`, you need to set the **Root Directory** to `web-frontend` in Vercel settings.

### Environment Variables
If you need environment variables later:
1. Go to Project Settings → Environment Variables
2. Add variables (e.g., `VITE_API_URL`, `VITE_APP_NAME`)
3. Redeploy

### Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Troubleshooting

### Build Fails
- Check that `web-frontend/package.json` has correct build script
- Ensure all dependencies are in `package.json` (not just devDependencies)
- Check Vercel build logs for specific errors

### 404 on Routes
- The `vercel.json` includes a rewrite rule to serve `index.html` for all routes
- This enables client-side routing

### Assets Not Loading
- Ensure public assets are in `web-frontend/public/`
- Check that paths use `/` (absolute) not `./` (relative)

## Post-Deployment

After deployment, you'll get a URL like:
- Preview: `https://legaldispatch-abc123.vercel.app`
- Production: `https://legaldispatch.vercel.app` (or your custom domain)

You can set up automatic deployments:
- Every push to `main` → Production
- Pull requests → Preview deployments

