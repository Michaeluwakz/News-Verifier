# Troubleshooting Guide - News Verifier

## Error: "Failed to load article analysis"

### Quick Fix Steps:

#### 1. Check Browser Console
Open your browser's Developer Tools (F12 or Right-click → Inspect) and check the Console tab for detailed error messages.

#### 2. Verify API Keys

Make sure your `.env.local` file has both API keys:

```bash
# Check your environment file
cat .env.local
```

Should show:
```env
NEWS_API_KEY=708e51a8de484b28b9dbb5e35c83e6a1
NEXT_PUBLIC_NEWS_API_KEY=708e51a8de484b28b9dbb5e35c83e6a1
GEMINI_API_KEY=AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyBmnqwP1y0zdFDKNT8BcfrII8z6zvIDETc
```

#### 3. Restart Development Server

```bash
# Stop the server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

#### 4. Clear Browser Cache

- Press `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Or clear cache in browser settings

---

## Common Issues & Solutions

### Issue 1: Article Not Found

**Symptoms**: Error says "Article not found"

**Solution**:
- Don't try to access articles directly via URL
- Always click on articles from the search results or home page
- The platform needs to search for the article first

### Issue 2: Gemini AI Timeout

**Symptoms**: "Analysis timeout" or takes > 30 seconds

**Solutions**:
1. **Check Gemini API Key**:
   - Verify key at [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Make sure it's not expired
   - Check API quota hasn't been exceeded

2. **Network Issues**:
   - Check internet connection
   - Try again in a few minutes
   - Gemini API might be temporarily unavailable

3. **Fallback**:
   - The platform will still show basic analysis even if AI fails
   - You'll see credibility scores without AI insights

### Issue 3: NewsAPI Rate Limit

**Symptoms**: No articles loading, or "Failed to fetch news"

**Solutions**:
1. Check your NewsAPI quota at [newsapi.org](https://newsapi.org)
2. Free tier allows 100 requests/day
3. Wait for quota to reset (resets daily)
4. Or upgrade your NewsAPI plan

### Issue 4: CORS or Network Errors

**Symptoms**: Network errors in console, blocked requests

**Solutions**:
1. Make sure dev server is running on `http://localhost:3000`
2. Don't use IP address, use `localhost`
3. Check firewall isn't blocking requests
4. Try disabling browser extensions temporarily

---

## Testing the Platform

### Test 1: Search Works
1. Go to homepage (`http://localhost:3000`)
2. Search for "technology"
3. Should see articles with credibility scores

### Test 2: Article Analysis Works
1. From search results, click any article
2. Should load article details
3. May take 5-30 seconds for full AI analysis
4. Should see credibility score even if AI analysis fails

### Test 3: Source Database Works
1. Click "Sources" in navigation
2. Should see list of 15 news sources
3. Can filter and search sources

---

## Debug Mode

### Enable Detailed Logging

The platform now has enhanced console logging. Check your browser console (F12) to see:

```
Loading article: [URL]
Search query: [query]
Search results: X articles found
Found article: [title]
Starting Gemini AI analysis...
AI analysis complete: [data]
```

If you see errors, they'll be detailed in the console.

---

## API Status Check

### Check NewsAPI Status
```bash
curl "https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_KEY"
```

### Check If Server Is Running
```bash
curl http://localhost:3000/api/sources
```

Should return JSON with source data.

---

## Known Limitations

### NewsAPI Free Tier
- ✅ 100 requests/day
- ✅ Last 30 days of articles only
- ✅ Some sources behind paywall
- ❌ Can't access older articles
- ❌ Limited to 100 results per search

### Gemini AI Free Tier
- ✅ 60 requests/minute
- ✅ 1,500 requests/day
- ✅ Good for development/testing
- ⚠️ May have occasional timeouts
- ⚠️ Rate limits apply

### Article Analysis
- Works best with recent articles (< 30 days)
- Requires article to be in NewsAPI database
- AI analysis can take 5-30 seconds
- Falls back to basic analysis if AI fails

---

## Step-by-Step: Analyzing an Article

### Correct Way:
1. ✅ Go to homepage
2. ✅ Search for topic (e.g., "technology")
3. ✅ Click on article card
4. ✅ Wait for analysis to complete
5. ✅ View credibility breakdown

### Won't Work:
1. ❌ Pasting article URL directly in browser
2. ❌ Bookmarking article analysis pages
3. ❌ Using very old article URLs (> 30 days)

---

## Getting Help

### 1. Check Console Logs
Look for specific error messages in:
- Browser console (F12)
- Terminal running `npm run dev`

### 2. Verify Configuration
```bash
# Check if API keys are set
echo $NEWS_API_KEY
echo $GEMINI_API_KEY

# Or check .env.local file
cat .env.local
```

### 3. Test Individual Components

**Test NewsAPI:**
```bash
curl "http://localhost:3000/api/news?category=technology"
```

**Test Search:**
```bash
curl "http://localhost:3000/api/news/search?q=tech"
```

**Test Sources:**
```bash
curl "http://localhost:3000/api/sources"
```

---

## Performance Tips

### Speed Up Analysis:
1. AI analysis runs in parallel (3 simultaneous calls)
2. 30-second timeout prevents hanging
3. Basic analysis always available as fallback
4. Results cached for 5 minutes

### Reduce API Usage:
1. Search less frequently
2. Use category browsing instead
3. Don't refresh pages unnecessarily
4. Consider upgrading API tiers for production

---

## Error Messages Explained

| Error | Meaning | Solution |
|-------|---------|----------|
| "Failed to load article analysis" | Generic error | Check console for details |
| "Article not found" | No matching article | Search from homepage |
| "Failed to fetch news" | NewsAPI error | Check API key & quota |
| "Analysis timeout" | Gemini AI slow | Wait and try again |
| "Invalid API key" | Wrong/missing key | Verify .env.local |
| "Rate limit exceeded" | Too many requests | Wait for reset |

---

## Still Having Issues?

### Checklist:
- [ ] Dev server is running (`npm run dev`)
- [ ] Visiting `http://localhost:3000` (not IP address)
- [ ] Both API keys in `.env.local`
- [ ] API keys are valid (not expired)
- [ ] Not exceeded API quotas
- [ ] Browser console shows detailed errors
- [ ] Internet connection is working
- [ ] No firewall blocking requests

### Fresh Start:
```bash
# Stop server
# Kill any hung processes
pkill -f "next dev"

# Clear Next.js cache
rm -rf .next

# Restart
npm run dev
```

### Last Resort:
```bash
# Complete rebuild
rm -rf .next node_modules
npm install
npm run dev
```

---

## Contact & Support

If you continue having issues:

1. Note the exact error message
2. Check browser console
3. Check terminal output
4. Review this troubleshooting guide
5. Try the fresh start steps above

The platform is designed to be resilient - even if AI analysis fails, you'll still get basic credibility scores!

---

**Remember**: The article analysis page works best when you click through from search results, not by accessing URLs directly!

