# 🚀 Vercel Deployment Guide - News Verifier

## Quick Deployment (2 Methods)

### Method 1: Deploy via Vercel CLI (Recommended - Fastest)

#### Step 1: Login to Vercel
```bash
vercel login
```
Follow the prompts to authenticate with your Vercel account.

#### Step 2: Deploy
```bash
vercel
```
- Press Enter to use default settings
- Confirm project settings
- Wait for deployment to complete

#### Step 3: Set Environment Variables
```bash
vercel env add NEWS_API_KEY
# Paste: 708e51a8de484b28b9dbb5e35c83e6a1

vercel env add NEXT_PUBLIC_NEWS_API_KEY
# Paste: 708e51a8de484b28b9dbb5e35c83e6a1

vercel env add GEMINI_API_KEY
# Paste: AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc

vercel env add NEXT_PUBLIC_GEMINI_API_KEY
# Paste: AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc
```

#### Step 4: Deploy to Production
```bash
vercel --prod
```

Your site will be live at: `https://your-project.vercel.app`

---

### Method 2: Deploy via Vercel Dashboard (Web Interface)

#### Step 1: Go to Vercel
Visit: https://vercel.com/new

#### Step 2: Import Your GitHub Repository
1. Click **"Add New..."** → **"Project"**
2. Click **"Import Git Repository"**
3. Find **"Michaeluwakz/News-Verifier"**
4. Click **"Import"**

#### Step 3: Configure Project
```
Framework Preset: Next.js
Root Directory: ./
Build Command: npm run build (auto-detected)
Output Directory: .next (auto-detected)
Install Command: npm install (auto-detected)
```

#### Step 4: Add Environment Variables
Click **"Environment Variables"** and add:

```env
# NewsAPI Configuration
NEWS_API_KEY = 708e51a8de484b28b9dbb5e35c83e6a1
NEXT_PUBLIC_NEWS_API_KEY = 708e51a8de484b28b9dbb5e35c83e6a1

# Gemini AI Configuration
GEMINI_API_KEY = AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc
NEXT_PUBLIC_GEMINI_API_KEY = AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc
```

**Important**: Select **"Production"**, **"Preview"**, and **"Development"** for all variables.

#### Step 5: Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes for build
3. Your site will be live! 🎉

---

## 📊 Expected Build Output

```
Building...
✓ Checking validity of types
✓ Creating an optimized production build
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (11/11)
✓ Finalizing page optimization

Route (app)                         Size     First Load JS
┌ ○ /                              7.5 kB         165 kB
├ ƒ /api/news                      0 B              0 B
├ ƒ /api/news/analyze              0 B              0 B
├ ƒ /api/news/search               0 B              0 B
├ ƒ /api/sources                   0 B              0 B
├ ƒ /article/[url]                28.7 kB         168 kB
├ ○ /search                       6.92 kB         178 kB
└ ○ /sources                      25.2 kB         167 kB

○  (Static)  prerendered as static content
ƒ  (Dynamic) server-rendered on demand

Build time: ~2-3 minutes
```

---

## 🔧 Post-Deployment Configuration

### 1. Custom Domain (Optional)
1. Go to **Project Settings** → **Domains**
2. Click **"Add Domain"**
3. Enter your domain (e.g., `newsverifier.com`)
4. Follow DNS configuration instructions
5. SSL certificate auto-generated

### 2. Enable Analytics
```bash
npm install @vercel/analytics
```

Then add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 3. Environment Variables Management

**View variables:**
```bash
vercel env ls
```

**Pull variables to local:**
```bash
vercel env pull
```

**Remove variable:**
```bash
vercel env rm VARIABLE_NAME
```

---

## 🌍 Your Deployed URLs

After deployment, you'll have:

**Production:** `https://news-verifier.vercel.app`  
**Preview:** `https://news-verifier-git-branch.vercel.app` (for each branch)  
**Development:** Local development

### Automatic Deployments

✅ Every push to `main` → **Production deployment**  
✅ Every push to other branches → **Preview deployment**  
✅ Pull requests → **Preview deployment with unique URL**

---

## 📱 Features Available After Deployment

✅ **Automatic HTTPS** - SSL certificate included  
✅ **Global CDN** - Fast worldwide  
✅ **Serverless Functions** - API routes auto-configured  
✅ **Edge Network** - Low latency  
✅ **Automatic Scaling** - Handles traffic spikes  
✅ **Zero Configuration** - Works out of the box  
✅ **Preview Deployments** - Test before production  
✅ **Analytics** - Built-in performance monitoring  

---

## 🔍 Verify Deployment

### Test Your Live Site

1. **Homepage**: `https://your-site.vercel.app`
   - Should load with search bar
   - Try searching for "technology"

2. **API Endpoints**: 
   - `https://your-site.vercel.app/api/news?category=technology`
   - Should return JSON with articles

3. **Search Page**: `https://your-site.vercel.app/search`
   - Try category browsing
   - Test search functionality

4. **Sources Page**: `https://your-site.vercel.app/sources`
   - Should show 15 news sources

---

## 🐛 Troubleshooting

### Build Fails

**Check build logs in Vercel dashboard**

Common issues:
- Missing environment variables
- TypeScript errors
- Dependency issues

**Solution:**
```bash
# Test build locally first
npm run build

# If successful, redeploy
vercel --prod
```

### Environment Variables Not Working

**Solution:**
1. Go to Vercel Dashboard
2. Project Settings → Environment Variables
3. Make sure variables are set for **Production**, **Preview**, AND **Development**
4. Redeploy: `vercel --prod`

### API Routes Failing

**Check:**
- Environment variables are set correctly
- API keys are valid
- Check function logs in Vercel dashboard

### Images Not Loading

**Already configured!** The `next.config.ts` allows all image domains:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**',
    },
  ],
}
```

---

## 📊 Monitor Your Deployment

### Vercel Dashboard
https://vercel.com/dashboard

**View:**
- Deployment status
- Build logs
- Function logs
- Analytics
- Performance metrics
- Error tracking

### Check Logs
```bash
vercel logs
```

### Check Deployment Status
```bash
vercel ls
```

---

## 🔄 Continuous Deployment

### Already Configured!

Every time you push to GitHub:
```bash
git add .
git commit -m "Update feature"
git push origin main
```

Vercel will automatically:
1. Detect the push
2. Start building
3. Run tests
4. Deploy if successful
5. Send you a notification

---

## 🎯 Deployment Checklist

Before deploying, ensure:
- [x] All environment variables documented
- [x] `.env.local` in `.gitignore`
- [x] Build succeeds locally (`npm run build`)
- [x] No TypeScript errors
- [x] API keys are valid
- [x] GitHub repository is up to date
- [x] `vercel.json` configured

After deploying:
- [ ] Test all pages
- [ ] Test search functionality
- [ ] Test category browsing
- [ ] Test article analysis
- [ ] Verify API endpoints
- [ ] Check environment variables
- [ ] Enable analytics (optional)
- [ ] Add custom domain (optional)

---

## 💰 Vercel Pricing

**Free Tier Includes:**
- ✅ Unlimited projects
- ✅ Automatic HTTPS
- ✅ 100 GB bandwidth/month
- ✅ 100 GB-Hours serverless function execution
- ✅ Preview deployments
- ✅ Analytics
- ✅ Edge Network

**Perfect for your News Verifier platform!**

---

## 🚀 Quick Commands Reference

```bash
# Login
vercel login

# Deploy preview
vercel

# Deploy production
vercel --prod

# Add environment variable
vercel env add VARIABLE_NAME

# List deployments
vercel ls

# View logs
vercel logs

# Remove deployment
vercel rm deployment-url

# Link to existing project
vercel link

# Pull environment variables
vercel env pull
```

---

## 🎊 Success!

Your News Verification Platform is now:
- ✅ **Live on Vercel**
- ✅ **Accessible worldwide**
- ✅ **Automatically updating**
- ✅ **SSL secured**
- ✅ **Performance optimized**

**Share your live site:**
```
🔗 https://your-project.vercel.app
```

---

## 📞 Support

**Vercel Documentation:** https://vercel.com/docs  
**Next.js Deployment:** https://nextjs.org/docs/deployment  
**Vercel Support:** https://vercel.com/support  

---

**Congratulations on deploying your AI-powered news verification platform! 🎉**

