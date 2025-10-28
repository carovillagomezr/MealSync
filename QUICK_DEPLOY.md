# Quick Deploy to Netlify

## Step 1: Push to GitHub
```bash
git init -b main
git add .
git commit -m "Initial commit: MealSync app"
git remote add origin https://github.com/YOUR_USERNAME/mealsync.git
git push -u origin main
```

## Step 2: Deploy on Netlify
1. Go to https://app.netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Settings will auto-detect:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

## Done! ✅
Your app will be live at: `https://your-site-name.netlify.app`

---

## Files Created for Deployment:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `.gitignore` - Git ignore rules
- ✅ `.nvmrc` - Node version specification
- ✅ `public/_redirects` - SPA routing support
- ✅ `DEPLOYMENT.md` - Full deployment guide

## Before Pushing:
Make sure to replace `YOUR_USERNAME` and repository name in the git commands above!
