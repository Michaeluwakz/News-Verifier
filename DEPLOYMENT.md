# Deployment Guide - News Verifier

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications. It's created by the same team and offers seamless integration.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/news-verifier.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: Next.js
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Add Environment Variables**
   In Vercel Dashboard → Settings → Environment Variables:
   ```
   NEWS_API_KEY=your_production_api_key
   NEXT_PUBLIC_NEWS_API_KEY=your_production_api_key
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site is live! 🎉

#### Vercel Benefits:
- ✅ Zero configuration
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Instant preview URLs
- ✅ Automatic scaling
- ✅ Free tier available

---

### Option 2: Netlify

1. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

2. **Environment Variables**
   Add in Netlify Dashboard → Site Settings → Environment Variables

3. **Deploy**
   - Connect GitHub repository
   - Configure build settings
   - Deploy

---

### Option 3: AWS Amplify

1. **Connect Repository**
   - Open AWS Amplify Console
   - Connect GitHub/GitLab repository

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables**
   Add in Amplify Console → App Settings → Environment Variables

---

### Option 4: Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:20-alpine AS base
   
   # Install dependencies
   FROM base AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   
   # Build application
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build
   
   # Production image
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production
   
   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs
   
   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
   
   USER nextjs
   EXPOSE 3000
   ENV PORT 3000
   
   CMD ["node", "server.js"]
   ```

2. **Build & Run**
   ```bash
   docker build -t news-verifier .
   docker run -p 3000:3000 -e NEWS_API_KEY=your_key news-verifier
   ```

---

### Option 5: Traditional VPS (DigitalOcean, Linode, etc.)

1. **Server Setup**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install PM2
   sudo npm install -g pm2
   ```

2. **Deploy Application**
   ```bash
   # Clone repository
   git clone https://github.com/yourusername/news-verifier.git
   cd news-verifier
   
   # Install dependencies
   npm install
   
   # Build application
   npm run build
   
   # Start with PM2
   pm2 start npm --name "news-verifier" -- start
   pm2 save
   pm2 startup
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 🔧 Production Configuration

### Environment Variables

Required for production:
```env
# API Keys
NEWS_API_KEY=your_production_key
NEXT_PUBLIC_NEWS_API_KEY=your_production_key

# App Configuration
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production

# Optional: Additional APIs
GUARDIAN_API_KEY=your_guardian_key
BING_NEWS_API_KEY=your_bing_key
```

### Next.js Configuration

Optimize `next.config.ts` for production:
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable standalone output for Docker
  output: 'standalone',
  
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  
  // Compression
  compress: true,
  
  // Performance
  poweredByHeader: false,
  
  // Redirects
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
```

---

## 📊 Performance Optimization

### 1. Enable Caching
```typescript
// In API routes
export const revalidate = 300; // Cache for 5 minutes
```

### 2. Image Optimization
- Use Next.js Image component
- Optimize source images
- Use WebP format when possible

### 3. Code Splitting
- Dynamic imports for large components
- Lazy load non-critical components

### 4. CDN Configuration
- Serve static assets from CDN
- Enable Brotli compression
- Set proper cache headers

---

## 🔒 Security Checklist

### Pre-Deployment
- [ ] All API keys in environment variables
- [ ] `.env.local` added to `.gitignore`
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention
- [ ] XSS protection enabled
- [ ] HTTPS enforced
- [ ] Security headers configured

### Security Headers
```typescript
// next.config.ts
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
      ],
    },
  ];
}
```

---

## 📈 Monitoring & Analytics

### 1. Vercel Analytics
```typescript
// app/layout.tsx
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

### 2. Error Tracking
Recommended: Sentry
```bash
npm install @sentry/nextjs
```

### 3. Performance Monitoring
- Web Vitals tracking
- API response times
- Error rates
- User engagement metrics

---

## 🔄 Continuous Deployment

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        env:
          NEWS_API_KEY: ${{ secrets.NEWS_API_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🧪 Pre-Deployment Testing

### Test Checklist
- [ ] All pages load correctly
- [ ] Search functionality works
- [ ] Article analysis displays properly
- [ ] Source database accessible
- [ ] Mobile responsive
- [ ] Cross-browser compatible
- [ ] API endpoints respond correctly
- [ ] Error handling works
- [ ] Loading states display
- [ ] Forms validate properly

### Testing Commands
```bash
# Build test
npm run build

# Start production server locally
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

---

## 🐛 Troubleshooting Deployment

### Common Issues

#### Build Fails
**Problem**: TypeScript errors during build
**Solution**: Run `npm run lint` locally and fix errors

#### API Errors in Production
**Problem**: 500 errors from API routes
**Solution**: Check environment variables are set correctly

#### Images Not Loading
**Problem**: External images blocked
**Solution**: Add domains to `next.config.ts` image configuration

#### Slow Performance
**Problem**: Long page load times
**Solution**: Enable caching, optimize images, use CDN

---

## 📝 Post-Deployment

### 1. Verify Deployment
- Test all major features
- Check analytics setup
- Verify API functionality
- Test on multiple devices

### 2. Monitor Performance
- Check response times
- Monitor error rates
- Track user engagement
- Review server logs

### 3. Set Up Alerts
- Downtime alerts
- Error rate thresholds
- Performance degradation
- API quota warnings

---

## 🌍 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as instructed
4. Wait for SSL certificate

### DNS Configuration
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

---

## 🔐 Environment-Specific Configuration

### Development
```env
NEWS_API_KEY=test_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Staging
```env
NEWS_API_KEY=staging_key
NEXT_PUBLIC_APP_URL=https://staging.yourdomain.com
```

### Production
```env
NEWS_API_KEY=production_key
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

---

## 📞 Support

If you encounter deployment issues:
1. Check this guide
2. Review Next.js deployment docs
3. Check hosting provider documentation
4. Open an issue on GitHub

---

**Congratulations on deploying News Verifier! 🎉**

Your platform is now helping people verify news and fight misinformation.


