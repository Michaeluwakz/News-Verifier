// Design System Constants
export const CREDIBILITY_COLORS = {
  high: '#10b981',      // Green
  medium: '#f59e0b',    // Amber
  low: '#ef4444',       // Red
  trust: '#3b82f6',     // Blue
} as const;

export const CREDIBILITY_THRESHOLDS = {
  high: 75,
  medium: 50,
  low: 0,
} as const;

// News Categories
export const NEWS_CATEGORIES = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology',
] as const;

// Geographic Regions
export const REGIONS = [
  { code: 'us', name: 'United States' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'ca', name: 'Canada' },
  { code: 'au', name: 'Australia' },
  { code: 'in', name: 'India' },
  { code: 'de', name: 'Germany' },
  { code: 'fr', name: 'France' },
] as const;

// Trusted News Sources Database
export const TRUSTED_SOURCES = [
  {
    id: 'associated-press',
    name: 'Associated Press',
    domain: 'apnews.com',
    credibility_score: 95,
    political_leaning: 'center' as const,
    tier: 'premium' as const,
  },
  {
    id: 'reuters',
    name: 'Reuters',
    domain: 'reuters.com',
    credibility_score: 95,
    political_leaning: 'center' as const,
    tier: 'premium' as const,
  },
  {
    id: 'bbc-news',
    name: 'BBC News',
    domain: 'bbc.com',
    credibility_score: 92,
    political_leaning: 'center' as const,
    tier: 'premium' as const,
  },
  {
    id: 'the-guardian',
    name: 'The Guardian',
    domain: 'theguardian.com',
    credibility_score: 88,
    political_leaning: 'center-left' as const,
    tier: 'premium' as const,
  },
  {
    id: 'the-wall-street-journal',
    name: 'Wall Street Journal',
    domain: 'wsj.com',
    credibility_score: 90,
    political_leaning: 'center-right' as const,
    tier: 'premium' as const,
  },
  {
    id: 'npr',
    name: 'NPR',
    domain: 'npr.org',
    credibility_score: 89,
    political_leaning: 'center-left' as const,
    tier: 'premium' as const,
  },
  {
    id: 'cnn',
    name: 'CNN',
    domain: 'cnn.com',
    credibility_score: 75,
    political_leaning: 'center-left' as const,
    tier: 'standard' as const,
  },
  {
    id: 'fox-news',
    name: 'Fox News',
    domain: 'foxnews.com',
    credibility_score: 72,
    political_leaning: 'center-right' as const,
    tier: 'standard' as const,
  },
] as const;

// Bias Detection Keywords
export const BIAS_KEYWORDS = {
  sensational: [
    'shocking', 'outrageous', 'unbelievable', 'stunning', 'explosive',
    'bombshell', 'devastating', 'slammed', 'destroyed', 'obliterated',
  ],
  emotional: [
    'terrifying', 'horrifying', 'heartbreaking', 'infuriating',
    'outrage', 'scandal', 'crisis', 'disaster',
  ],
  absolute: [
    'always', 'never', 'everyone', 'nobody', 'all', 'none',
    'completely', 'totally', 'absolutely',
  ],
} as const;

// API Configuration
export const API_CONFIG = {
  NEWS_API_BASE: 'https://newsapi.org/v2',
  GUARDIAN_API_BASE: 'https://content.guardianapis.com',
  RESULTS_PER_PAGE: 20,
  MAX_RESULTS: 100,
} as const;


