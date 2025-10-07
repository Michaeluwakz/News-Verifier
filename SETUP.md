# Setup Guide - News Verifier Platform

## Quick Start (5 minutes)

### Step 1: Get Your NewsAPI Key

1. Go to [https://newsapi.org/register](https://newsapi.org/register)
2. Create a free account
3. Copy your API key from the dashboard
4. **Important**: Free tier allows 100 requests/day and has limitations on date ranges (only articles from the last month)

### Step 2: Configure Environment

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and replace `your_api_key_here` with your actual NewsAPI key:
   ```env
   NEWS_API_KEY=your_actual_api_key_here
   NEXT_PUBLIC_NEWS_API_KEY=your_actual_api_key_here
   ```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 🎯 First Steps

### 1. Homepage
- Open [http://localhost:3000](http://localhost:3000)
- You'll see the landing page with a search bar
- Try searching for recent news topics like "technology" or "climate"

### 2. Search for News
- Use the search bar to find articles
- Browse by category (general, business, technology, etc.)
- Filter by credibility level
- Sort by relevance, credibility, or date

### 3. Analyze Articles
- Click on any article card to see detailed credibility analysis
- View the breakdown of credibility factors
- Check bias indicators
- See fact-checking status

### 4. Explore Sources
- Visit [http://localhost:3000/sources](http://localhost:3000/sources)
- Browse the comprehensive source reliability database
- Filter by tier and political leaning
- View detailed metrics for each source

## 📝 Important Notes

### NewsAPI Limitations (Free Tier)

- **Rate Limit**: 100 requests per day
- **Date Range**: Only articles from the last month
- **Delay**: Some articles may have a 15-minute delay
- **Search**: Limited to 100 results per query

### Upgrade Options

For production use, consider:
1. **NewsAPI Business Plan**: Unlimited requests, full archive access
2. **Alternative APIs**:
   - Guardian API (free with registration)
   - Bing News Search API
   - Associated Press API
   - Reuters API

## 🛠 Development Tips

### Hot Reload
Changes to files automatically reload in the browser. No need to restart the server.

### API Testing
Test API endpoints directly:
```bash
# Get top headlines
curl "http://localhost:3000/api/news?category=technology"

# Search articles
curl "http://localhost:3000/api/news/search?q=climate"

# Get sources
curl "http://localhost:3000/api/sources"
```

### Debugging
- API responses are logged in the terminal
- Check browser console for client-side errors
- Use React DevTools for component inspection

## 🎨 Customization

### Colors
Edit `/lib/constants.ts` to change credibility colors:
```typescript
export const CREDIBILITY_COLORS = {
  high: '#10b981',    // Change green shade
  medium: '#f59e0b',  // Change amber shade
  low: '#ef4444',     // Change red shade
}
```

### Source Database
Add more sources in `/lib/source-reliability.ts`:
```typescript
{
  id: 'new-source',
  name: 'New Source Name',
  domain: 'newsource.com',
  credibility_score: 85,
  // ... other properties
}
```

### Credibility Algorithm
Adjust scoring weights in `/lib/credibility-scoring.ts`:
```typescript
const weights = {
  source_reliability: 0.30,  // Adjust weight
  cross_verification: 0.20,
  // ... other weights
}
```

## 🐛 Troubleshooting

### Error: "NewsAPI error: 429"
**Problem**: Too many requests (rate limit exceeded)
**Solution**: Wait for rate limit to reset (resets daily) or upgrade API plan

### Error: "NewsAPI error: 426"
**Problem**: Trying to access old articles on free tier
**Solution**: Use articles from the last month only or upgrade

### Error: "Failed to fetch news"
**Problem**: Invalid API key or network issue
**Solution**: 
1. Check your API key in `.env.local`
2. Verify the key is valid at newsapi.org
3. Check internet connection

### No articles showing up
**Problem**: Empty search results
**Solution**:
1. Try different search terms
2. Use recent topics (last 30 days)
3. Try browsing by category instead
4. Check API quota hasn't been exceeded

### Build errors
**Problem**: TypeScript or ESLint errors
**Solution**:
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 🚀 Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

- **Netlify**: Add `next.config.ts` adapter
- **AWS Amplify**: Follow Next.js deployment guide
- **Docker**: Use Next.js standalone output

### Environment Variables for Production

Add these in your hosting platform:
```env
NEWS_API_KEY=your_production_api_key
NEXT_PUBLIC_NEWS_API_KEY=your_production_api_key
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## 📊 Performance Optimization

### Caching
API responses are cached for 5 minutes by default. Adjust in `/lib/api-utils.ts`:
```typescript
next: { revalidate: 300 } // 5 minutes
```

### Image Optimization
Images are automatically optimized by Next.js Image component.

### Bundle Size
Check bundle size:
```bash
npm run build
```

## 🔒 Security Best Practices

1. **Never commit `.env.local`** - It's in `.gitignore` by default
2. **Use environment variables** for all API keys
3. **Enable CORS** properly for production
4. **Rate limit** your API endpoints
5. **Sanitize user inputs** before processing

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NewsAPI Documentation](https://newsapi.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Shadcn/ui Components](https://ui.shadcn.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

## 💡 Feature Ideas

### Easy Additions
- Add more news sources to the database
- Create custom credibility presets
- Add dark mode toggle
- Export analysis as PDF
- Share analysis on social media

### Advanced Features
- User accounts and saved articles
- Custom alerts for topics
- Email digest of verified news
- Browser extension
- Mobile app

## 🤝 Getting Help

If you encounter issues:

1. Check this setup guide
2. Review the main README.md
3. Check the troubleshooting section
4. Search existing GitHub issues
5. Open a new issue with:
   - Error message
   - Steps to reproduce
   - Environment details (OS, Node version, etc.)

---

Happy verifying! 🔍✨


