import { SourceReliability } from '@/types';

// Comprehensive Source Reliability Database
export const sourceReliabilityDatabase: SourceReliability[] = [
  {
    id: 'associated-press',
    name: 'Associated Press',
    domain: 'apnews.com',
    credibility_score: 95,
    political_leaning: 'center',
    ownership: 'Nonprofit cooperative',
    historical_accuracy: 96,
    bias_rating: 15,
    fact_check_record: {
      total: 1000,
      passed: 960,
      failed: 40,
    },
    tier: 'premium',
  },
  {
    id: 'reuters',
    name: 'Reuters',
    domain: 'reuters.com',
    credibility_score: 95,
    political_leaning: 'center',
    ownership: 'Thomson Reuters Corporation',
    historical_accuracy: 95,
    bias_rating: 12,
    fact_check_record: {
      total: 950,
      passed: 920,
      failed: 30,
    },
    tier: 'premium',
  },
  {
    id: 'bbc-news',
    name: 'BBC News',
    domain: 'bbc.com',
    credibility_score: 92,
    political_leaning: 'center',
    ownership: 'British Broadcasting Corporation (Public)',
    historical_accuracy: 93,
    bias_rating: 18,
    fact_check_record: {
      total: 900,
      passed: 837,
      failed: 63,
    },
    tier: 'premium',
  },
  {
    id: 'the-guardian',
    name: 'The Guardian',
    domain: 'theguardian.com',
    credibility_score: 88,
    political_leaning: 'center-left',
    ownership: 'Scott Trust Limited',
    historical_accuracy: 89,
    bias_rating: 30,
    fact_check_record: {
      total: 800,
      passed: 712,
      failed: 88,
    },
    tier: 'premium',
  },
  {
    id: 'the-wall-street-journal',
    name: 'Wall Street Journal',
    domain: 'wsj.com',
    credibility_score: 90,
    political_leaning: 'center-right',
    ownership: 'News Corp (Rupert Murdoch)',
    historical_accuracy: 91,
    bias_rating: 28,
    fact_check_record: {
      total: 850,
      passed: 773,
      failed: 77,
    },
    tier: 'premium',
  },
  {
    id: 'npr',
    name: 'NPR',
    domain: 'npr.org',
    credibility_score: 89,
    political_leaning: 'center-left',
    ownership: 'National Public Radio (Nonprofit)',
    historical_accuracy: 90,
    bias_rating: 25,
    fact_check_record: {
      total: 700,
      passed: 630,
      failed: 70,
    },
    tier: 'premium',
  },
  {
    id: 'the-new-york-times',
    name: 'The New York Times',
    domain: 'nytimes.com',
    credibility_score: 87,
    political_leaning: 'center-left',
    ownership: 'The New York Times Company',
    historical_accuracy: 88,
    bias_rating: 32,
    fact_check_record: {
      total: 900,
      passed: 792,
      failed: 108,
    },
    tier: 'premium',
  },
  {
    id: 'the-washington-post',
    name: 'The Washington Post',
    domain: 'washingtonpost.com',
    credibility_score: 86,
    political_leaning: 'center-left',
    ownership: 'Nash Holdings (Jeff Bezos)',
    historical_accuracy: 87,
    bias_rating: 33,
    fact_check_record: {
      total: 850,
      passed: 740,
      failed: 110,
    },
    tier: 'premium',
  },
  {
    id: 'cnn',
    name: 'CNN',
    domain: 'cnn.com',
    credibility_score: 75,
    political_leaning: 'center-left',
    ownership: 'Warner Bros. Discovery',
    historical_accuracy: 78,
    bias_rating: 42,
    fact_check_record: {
      total: 1000,
      passed: 780,
      failed: 220,
    },
    tier: 'standard',
  },
  {
    id: 'fox-news',
    name: 'Fox News',
    domain: 'foxnews.com',
    credibility_score: 72,
    political_leaning: 'right',
    ownership: 'Fox Corporation',
    historical_accuracy: 74,
    bias_rating: 48,
    fact_check_record: {
      total: 950,
      passed: 703,
      failed: 247,
    },
    tier: 'standard',
  },
  {
    id: 'abc-news',
    name: 'ABC News',
    domain: 'abcnews.go.com',
    credibility_score: 78,
    political_leaning: 'center',
    ownership: 'The Walt Disney Company',
    historical_accuracy: 80,
    bias_rating: 35,
    fact_check_record: {
      total: 750,
      passed: 600,
      failed: 150,
    },
    tier: 'standard',
  },
  {
    id: 'nbc-news',
    name: 'NBC News',
    domain: 'nbcnews.com',
    credibility_score: 77,
    political_leaning: 'center-left',
    ownership: 'NBCUniversal (Comcast)',
    historical_accuracy: 79,
    bias_rating: 37,
    fact_check_record: {
      total: 780,
      passed: 616,
      failed: 164,
    },
    tier: 'standard',
  },
  {
    id: 'usa-today',
    name: 'USA Today',
    domain: 'usatoday.com',
    credibility_score: 76,
    political_leaning: 'center',
    ownership: 'Gannett',
    historical_accuracy: 77,
    bias_rating: 36,
    fact_check_record: {
      total: 650,
      passed: 500,
      failed: 150,
    },
    tier: 'standard',
  },
  {
    id: 'politico',
    name: 'Politico',
    domain: 'politico.com',
    credibility_score: 82,
    political_leaning: 'center',
    ownership: 'Axel Springer SE',
    historical_accuracy: 84,
    bias_rating: 30,
    fact_check_record: {
      total: 600,
      passed: 504,
      failed: 96,
    },
    tier: 'premium',
  },
  {
    id: 'the-economist',
    name: 'The Economist',
    domain: 'economist.com',
    credibility_score: 91,
    political_leaning: 'center',
    ownership: 'The Economist Group',
    historical_accuracy: 92,
    bias_rating: 22,
    fact_check_record: {
      total: 500,
      passed: 460,
      failed: 40,
    },
    tier: 'premium',
  },
];

export function getSourceReliability(sourceName: string): SourceReliability | null {
  const normalized = sourceName.toLowerCase();
  return sourceReliabilityDatabase.find(
    (source) =>
      source.name.toLowerCase() === normalized ||
      normalized.includes(source.domain.replace('.com', '')) ||
      normalized.includes(source.name.toLowerCase())
  ) || null;
}

export function getCredibilityTier(score: number): 'high' | 'medium' | 'low' {
  if (score >= 85) return 'high';
  if (score >= 70) return 'medium';
  return 'low';
}


