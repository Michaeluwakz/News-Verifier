# Quick Start Guide - Get Running in 5 Minutes! ⚡

## Step 1: Get Your API Key (2 minutes)

1. Visit **[NewsAPI.org](https://newsapi.org/register)**
2. Sign up for a **free account**
3. Copy your API key from the dashboard

> **Note**: The free tier gives you 100 requests/day and access to articles from the last 30 days.

---

## Step 2: Configure Your Environment (1 minute)

1. Open your terminal in the project directory:
   ```bash
   cd /Users/mykeluwakz/Desktop/News
   ```

2. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Edit `.env.local` and add your NewsAPI key:
   ```env
   NEWS_API_KEY=paste_your_api_key_here
   NEXT_PUBLIC_NEWS_API_KEY=paste_your_api_key_here
   ```

---

## Step 3: Install Dependencies (1 minute)

```bash
npm install
```

This installs all required packages (~333 packages).

---

## Step 4: Start the Development Server (30 seconds)

```bash
npm run dev
```

You'll see:
```
▲ Next.js 15.5.4
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.3s
```

---

## Step 5: Open Your Browser (30 seconds)

Visit **[http://localhost:3000](http://localhost:3000)**

You should see the News Verifier landing page! 🎉

---

## What to Try First

### 1. Search for News
- Use the search bar on the homepage
- Try searching for: **"technology"**, **"climate"**, **"health"**
- See instant credibility scores!

### 2. Browse by Category
- Click on **Search** in the navigation
- Select a category like **Technology** or **Business**
- Filter by credibility level

### 3. Analyze an Article
- Click on any article card
- View detailed credibility breakdown
- See bias indicators and source information

### 4. Explore Sources
- Click **Sources** in navigation
- Browse the source reliability database
- Filter by political leaning or tier

---

## Common Issues & Solutions

### ❌ "Failed to fetch news"
**Problem**: Invalid API key or no API key set
**Solution**: 
1. Check your `.env.local` file exists
2. Verify your API key is correct
3. Restart the dev server (`Ctrl+C` then `npm run dev`)

### ❌ "Cannot find module..."
**Problem**: Dependencies not installed
**Solution**: Run `npm install` again

### ❌ Port 3000 already in use
**Problem**: Another app is using port 3000
**Solution**: 
- Stop other app, OR
- Run on different port: `npm run dev -- -p 3001`

### ❌ No articles showing up
**Problem**: Rate limit or search query issue
**Solution**:
- Use recent topics (last 30 days on free tier)
- Check API quota at newsapi.org
- Try browsing by category instead

---

## Next Steps

### 📚 Learn More
- Read `README.md` for full documentation
- Check `FEATURES.md` for feature details
- Review `SETUP.md` for advanced configuration

### 🚀 Deploy to Production
- See `DEPLOYMENT.md` for deployment guides
- Vercel deployment (recommended): 5 minutes
- Free hosting available!

### 🛠️ Customize
- Edit colors in `lib/constants.ts`
- Add sources in `lib/source-reliability.ts`
- Adjust scoring in `lib/credibility-scoring.ts`

---

## Project Structure Overview

```
News/
├── app/              → Pages and API routes
│   ├── page.tsx      → Landing page (/)
│   ├── search/       → Search page
│   ├── sources/      → Source database
│   └── api/          → API endpoints
├── components/       → UI components
├── lib/              → Core logic
└── types/            → TypeScript types
```

---

## Available Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter

# Useful during development
npm run build        # Check for errors
```

---

## Features at a Glance

✅ **Real-time News Search** - Search across multiple sources  
✅ **Credibility Scoring** - 0-100 score with detailed breakdown  
✅ **Bias Detection** - Political leaning analysis  
✅ **Source Database** - 15 major news sources profiled  
✅ **Responsive Design** - Works on mobile, tablet, desktop  
✅ **Fast & Modern** - Built with Next.js 15 & TypeScript  

---

## Getting Help

**Documentation Files:**
- `QUICK_START.md` ← You are here
- `README.md` - Main documentation
- `SETUP.md` - Detailed setup guide
- `FEATURES.md` - Feature documentation
- `DEPLOYMENT.md` - Deployment guide

**Troubleshooting:**
1. Check `SETUP.md` troubleshooting section
2. Verify all steps were followed
3. Check terminal for error messages
4. Restart the development server

---

## Success Checklist

- [ ] NewsAPI key obtained
- [ ] `.env.local` file created with API key
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Browser opens to http://localhost:3000
- [ ] Can search for news
- [ ] Articles display with credibility scores
- [ ] Can navigate between pages

---

## 🎉 You're All Set!

Congratulations! Your News Verifier platform is now running.

**Have fun exploring and verifying news!** 🔍✨

---

## Quick Reference Card

| Action | Command |
|--------|---------|
| Start dev server | `npm run dev` |
| Stop server | `Ctrl + C` |
| Build project | `npm run build` |
| Check for errors | `npm run lint` |
| Open in browser | http://localhost:3000 |
| API docs | See README.md |

---

**Need more help?** Check `SETUP.md` for detailed instructions and troubleshooting.


