# MealSync - Netlify Deployment Guide

## Prerequisites
- GitHub account
- Netlify account (free tier works perfectly)
- Git installed locally

## Quick Deployment Steps

### 1. Push to GitHub

```bash
# Initialize git repository (if not already done)
git init -b main

# Add all files
git add .

# Commit
git commit -m "Initial commit: MealSync app ready for deployment"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

### 2. Deploy to Netlify

#### Option A: Netlify UI (Recommended)
1. Log in to [Netlify](https://app.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your GitHub account
5. Select your repository
6. Configure build settings (should auto-detect):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20 (automatically detected from .nvmrc)
7. Click "Deploy site"

#### Option B: Netlify CLI
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### 3. Custom Domain (Optional)
1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow the instructions to configure DNS

## Build Configuration

The following files configure your Netlify deployment:

- **netlify.toml** - Main Netlify configuration
  - Build command: `npm run build`
  - Publish directory: `dist`
  - SPA redirect rules
  - Security headers
  - Cache optimization

- **.nvmrc** - Specifies Node.js version (20)

- **public/_redirects** - Backup redirect rules for SPA routing

- **.gitignore** - Prevents committing unnecessary files

## Environment Variables (If Needed)

If you add API keys or environment variables later:

1. Go to Netlify Dashboard → Site settings → Environment variables
2. Add your variables (e.g., `VITE_API_KEY`)
3. Redeploy the site

In your code, access them with:
```javascript
const apiKey = import.meta.env.VITE_API_KEY
```

## Testing Build Locally

Before deploying, test the production build:

```bash
# Build the app
npm run build

# Preview the production build
npm run preview
```

## Troubleshooting

### Build Fails
- Check that all dependencies are in package.json
- Verify Node version matches .nvmrc
- Review build logs in Netlify dashboard

### 404 Errors on Routes
- Ensure netlify.toml has the SPA redirect rule
- Check that public/_redirects file exists

### Blank Page After Deploy
- Check browser console for errors
- Verify base path in vite.config.js
- Check that assets are loading correctly

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch automatically triggers a new deployment
- Pull requests create preview deployments
- Rollback to previous deployments anytime from Netlify dashboard

## Performance Tips

1. **Enable Asset Optimization** (Netlify Dashboard)
   - Minify CSS, JS, and images
   - Enable Brotli compression

2. **Configure Caching**
   - Already configured in netlify.toml
   - Assets cached for 1 year

3. **Enable HTTPS**
   - Automatically enabled by Netlify
   - Free SSL certificate

## Monitoring

- View deployment status in Netlify dashboard
- Check analytics (if enabled)
- Monitor build times and errors

## Support

- [Netlify Documentation](https://docs.netlify.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Router with Netlify](https://ui.dev/react-router-cannot-get-url-refresh)

---

**Your MealSync app is now ready to deploy! 🚀**
