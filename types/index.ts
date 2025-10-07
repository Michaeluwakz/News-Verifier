// Core Types for News Verification Platform

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: NewsSource;
  author: string | null;
}

export interface NewsSource {
  id: string | null;
  name: string;
}

export interface CredibilityScore {
  overall: number; // 0-100
  factors: {
    source_reliability: number;
    cross_verification: number;
    sentiment_analysis: number;
    factual_consistency: number;
    author_credibility: number;
    viral_pattern: number;
  };
  flags: string[]; // ["biased-language", "unverified-claims", "contradictory-sources"]
  verdict: 'Highly Credible' | 'Credible' | 'Questionable' | 'Not Credible';
}

export interface AnalyzedArticle extends Article {
  credibility: CredibilityScore;
  similar_articles: SimilarArticle[];
  bias_indicators: BiasIndicator[];
  fact_checks: FactCheck[];
}

export interface SimilarArticle {
  source: string;
  credibility: number;
  title: string;
  url: string;
  publishedAt: string;
}

export interface BiasIndicator {
  type: 'political' | 'sensational' | 'emotional' | 'misleading';
  severity: 'low' | 'medium' | 'high';
  description: string;
  location: string; // Where in the article
}

export interface FactCheck {
  claim: string;
  verdict: string;
  source: string;
  url: string;
}

export interface CredibilityMetrics {
  average_score: number;
  high_credibility_count: number;
  medium_credibility_count: number;
  low_credibility_count: number;
  total_articles: number;
}

export interface SourceStats {
  total_sources: number;
  verified_sources: number;
  political_diversity: {
    left: number;
    center: number;
    right: number;
    unknown: number;
  };
}

export interface TimelinePoint {
  date: string;
  event: string;
  source: string;
  credibility: number;
}

export interface SearchResult {
  articles: AnalyzedArticle[];
  credibility_breakdown: CredibilityMetrics;
  source_diversity: SourceStats;
  timeline_analysis: TimelinePoint[];
  related_fact_checks: FactCheck[];
}

export interface SourceReliability {
  id: string;
  name: string;
  domain: string;
  credibility_score: number;
  political_leaning: 'left' | 'center-left' | 'center' | 'center-right' | 'right' | 'unknown';
  ownership: string;
  historical_accuracy: number;
  bias_rating: number; // 0-100, lower is better
  fact_check_record: {
    total: number;
    passed: number;
    failed: number;
  };
  tier: 'premium' | 'standard' | 'questionable';
}

export interface SearchFilters {
  dateRange: {
    from: Date | null;
    to: Date | null;
  };
  sources: string[];
  credibilityTier: ('high' | 'medium' | 'low')[];
  region: string[];
  categories: string[];
  politicalLeaning: ('left' | 'center' | 'right')[];
}

export interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}

export interface AIAnalysis {
  headline_sensationalism: {
    score: number; // 0-100, higher means more sensational
    indicators: string[];
  };
  bias_detection: {
    type: string[];
    confidence: number;
    highlights: Array<{
      text: string;
      type: string;
      severity: 'low' | 'medium' | 'high';
    }>;
  };
  fact_consistency: {
    score: number;
    contradictions: string[];
  };
}


