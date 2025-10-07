# News Verifier - AI-Powered News Credibility Analysis Platform

A sophisticated web application that employs AI-powered analysis to detect potential fake news, bias, and misinformation patterns. Built with Next.js 14, TypeScript, and modern web technologies.

![News Verifier](https://img.shields.io/badge/Next.js-15.5.4-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Project Vision

Create a sophisticated platform that not only fetches news from various sources but also employs AI-powered analysis to detect potential fake news, bias, and misinformation patterns.

## 👥 Target Audience

- **General Users**: People seeking verified news
- **Journalists & Researchers**: Fact-checking tool
- **Educators**: Teaching media literacy
- **Business Professionals**: Market intelligence with credibility scoring

## ✨ Core Features

### 1. Intelligent News Search & Aggregation
- Multi-source news aggregation using NewsAPI
- Advanced filtering by:
  - Date range
  - Source credibility tier
  - Geographic region
  - Political leaning
  - Topic categories

### 2. Fake News Detection System
- **Credibility Score** (0-100) based on:
  - Source reliability
  - Cross-verification
  - Sentiment analysis
  - Factual consistency
  - Author credibility
  - Viral pattern analysis
- **Automated Flag Detection**:
  - Biased language
  - Unverified claims
  - Contradictory sources
  - Clickbait headlines
  - Missing attribution

### 3. News Comparison Dashboard
- Side-by-side article comparison from different sources
- Timeline analysis of story development
- Source credibility visualization
- Fact-checking overlay

### 4. Source Reliability Database
- Comprehensive news source credibility rankings
- Historical accuracy scores
- Ownership transparency
- Political leaning analysis
- Fact-check record tracking

## 🛠 Technical Stack

### Frontend
- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui components
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **API Routes**: Next.js API routes
- **Primary News Source**: NewsAPI
- **AI/NLP**: AI-powered analysis algorithms

## 📦 Installation

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn
- NewsAPI key (get it at [https://newsapi.org/register](https://newsapi.org/register))

### Setup Steps

1. **Clone the repository**
   ```bash
   cd /path/to/News
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # NewsAPI Configuration
   NEWS_API_KEY=your_api_key_here
   NEXT_PUBLIC_NEWS_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Key Pages & Features

### 1. Landing Page (`/`)
- Hero section with search prominence
- Live credibility metrics dashboard
- Featured verified stories
- How-it-works section

### 2. Search Results Page (`/search`)
- Real-time news search
- Advanced filtering options
- Credibility metrics breakdown
- Sort by relevance, credibility, or date

### 3. Article Analysis Page (`/article/[url]`)
- Detailed credibility score breakdown
- Cross-source verification
- Bias detection highlights
- Related fact-checks
- Source information panel

### 4. Source Reliability Database (`/sources`)
- Comprehensive source listings
- Filter by tier and political leaning
- Detailed credibility metrics
- Fact-check record display

## 🎨 Design System

### Color Palette
```css
:root {
  --credibility-high: #10b981;    /* Green */
  --credibility-medium: #f59e0b;  /* Amber */
  --credibility-low: #ef4444;     /* Red */
  --trust-indicator: #3b82f6;     /* Blue */
}
```

### Key Visual Elements
- **Credibility Meter**: Color-coded score indicators (0-100)
- **Trust Badges**: Verified source markers
- **Bias Indicators**: Political leaning visualizations
- **Progress Bars**: Score breakdown visualization

## 📊 Credibility Scoring Algorithm

The credibility score is calculated using a weighted algorithm:

```typescript
Factors:
- Source Reliability (30%): Historical accuracy and trust rating
- Cross-Verification (20%): Availability of similar reports
- Sentiment Analysis (15%): Detection of biased language
- Factual Consistency (15%): Internal fact checking
- Author Credibility (10%): Author reputation
- Viral Pattern (10%): Suspicious sharing patterns

Overall Score = Weighted Average (0-100)

Verdict:
- 80-100: Highly Credible
- 60-79: Credible
- 40-59: Questionable
- 0-39: Not Credible
```

## 🔍 AI-Powered Analysis Features

### 1. Headline Sensationalism Detection
- Identifies excessive punctuation
- Detects ALL CAPS words
- Flags sensational keywords
- Recognizes clickbait patterns

### 2. Bias Detection
- Political leaning analysis
- Emotional language detection
- Absolute statement identification
- Source-based bias scoring

### 3. Fact Consistency Analysis
- Quote verification
- Source attribution checking
- Contradiction detection
- Citation validation

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔐 API Routes

### `/api/news`
- **Method**: GET
- **Description**: Fetch news articles
- **Parameters**: `q`, `category`, `country`, `from`, `to`, `sources`, `pageSize`, `page`

### `/api/news/search`
- **Method**: GET
- **Description**: Search and analyze news articles
- **Parameters**: `q` (required), `from`, `to`, `sources`
- **Response**: Analyzed articles with credibility scores

### `/api/news/analyze`
- **Method**: POST
- **Description**: Analyze a specific article
- **Body**: Article object
- **Response**: Detailed credibility analysis with AI insights

### `/api/sources`
- **Method**: GET
- **Description**: Get all news sources with reliability data
- **Response**: Array of source reliability information

## 🧪 Testing & Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📚 Project Structure

```
News/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   │   ├── news/           # News endpoints
│   │   └── sources/        # Source endpoints
│   ├── article/[url]/      # Article analysis page
│   ├── search/             # Search results page
│   ├── sources/            # Source database page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/              # React components
│   ├── ui/                 # Shadcn/ui components
│   ├── article-card.tsx    # Article display card
│   ├── bias-indicator.tsx  # Bias visualization
│   ├── credibility-meter.tsx # Score display
│   ├── navigation.tsx      # Navigation bar
│   ├── search-bar.tsx      # Search component
│   └── trust-badge.tsx     # Trust indicator
├── lib/                     # Utility libraries
│   ├── api-utils.ts        # API helper functions
│   ├── constants.ts        # App constants
│   ├── credibility-scoring.ts # Scoring algorithms
│   ├── source-reliability.ts  # Source database
│   └── utils.ts            # General utilities
├── store/                   # State management
│   └── news-store.ts       # Zustand store
├── types/                   # TypeScript types
│   └── index.ts            # Type definitions
├── hooks/                   # Custom React hooks
│   └── use-debounce.ts     # Debounce hook
└── public/                  # Static assets
```

## 🌟 Unique Selling Points

### 1. Educational Focus
- Media Literacy Guides
- How to Spot Fake News tutorials
- Source Evaluation training
- Critical Thinking exercises

### 2. Transparency Features
- Open Scoring Methodology
- Algorithm Explainability
- User Feedback Integration
- Regular Accuracy Audits

### 3. Social Impact
- Misinformation Trend Alerts
- Election Integrity Mode
- Crisis Situation Verification
- Public Health Fact-Checks

## 🚧 Roadmap

### Phase 1: Core News Platform ✅
- NewsAPI integration
- Basic search interface
- Article display
- Responsive design

### Phase 2: Credibility Framework ✅
- Source reliability database
- Basic scoring algorithm
- Comparison tools
- User profiles

### Phase 3: AI Integration ✅
- NLP analysis implementation
- Pattern recognition
- Advanced detection algorithms

### Phase 4: Future Enhancements
- Browser extension
- Mobile app
- Community fact-checking
- Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **NewsAPI**: Primary news data provider
- **Shadcn/ui**: Beautiful UI components
- **Lucide**: Icon library
- **Vercel**: Deployment platform

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🔗 Links

- [Live Demo](#) (Coming soon)
- [Documentation](#) (Coming soon)
- [API Reference](#) (Coming soon)

---

Built with ❤️ using Next.js 15, TypeScript, and modern web technologies.
