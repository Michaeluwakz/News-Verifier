import { Article, CredibilityScore, AIAnalysis } from '@/types';
import { getSourceReliability } from './source-reliability';
import { BIAS_KEYWORDS } from './constants';

/**
 * Calculate comprehensive credibility score for an article
 */
export function calculateCredibilityScore(
  article: Article,
  aiAnalysis?: AIAnalysis
): CredibilityScore {
  const factors = {
    source_reliability: calculateSourceReliability(article.source.name),
    cross_verification: calculateCrossVerification(article),
    sentiment_analysis: calculateSentimentScore(article),
    factual_consistency: aiAnalysis?.fact_consistency.score || 75,
    author_credibility: calculateAuthorCredibility(article.author),
    viral_pattern: calculateViralPattern(article),
  };

  // Weighted average with different importance levels
  const weights = {
    source_reliability: 0.30,
    cross_verification: 0.20,
    sentiment_analysis: 0.15,
    factual_consistency: 0.15,
    author_credibility: 0.10,
    viral_pattern: 0.10,
  };

  const overall = Math.round(
    factors.source_reliability * weights.source_reliability +
    factors.cross_verification * weights.cross_verification +
    factors.sentiment_analysis * weights.sentiment_analysis +
    factors.factual_consistency * weights.factual_consistency +
    factors.author_credibility * weights.author_credibility +
    factors.viral_pattern * weights.viral_pattern
  );

  const flags = detectFlags(article, aiAnalysis);
  const verdict = determineVerdict(overall, flags);

  return {
    overall,
    factors,
    flags,
    verdict,
  };
}

/**
 * Calculate source reliability score
 */
function calculateSourceReliability(sourceName: string): number {
  const sourceData = getSourceReliability(sourceName);
  return sourceData?.credibility_score || 50; // Default to medium if unknown
}

/**
 * Estimate cross-verification potential
 * In a real implementation, this would check if the story appears in multiple sources
 */
function calculateCrossVerification(article: Article): number {
  // Mock implementation - in production, this would:
  // 1. Search for similar articles
  // 2. Compare reporting across sources
  // 3. Verify quotes and facts
  
  const content = article.content || '';
  const hasMultipleSources = content.length > 500; // Proxy for detail
  const hasQuotes = /[""]/.test(content);
  const hasLinks = /http/.test(content);
  
  let score = 60;
  if (hasMultipleSources) score += 15;
  if (hasQuotes) score += 15;
  if (hasLinks) score += 10;
  
  return Math.min(score, 95);
}

/**
 * Analyze sentiment and detect sensationalism
 */
function calculateSentimentScore(article: Article): number {
  const fullText = `${article.title || ''} ${article.description || ''}`.toLowerCase();
  
  let sensationalismCount = 0;
  let emotionalCount = 0;
  let absoluteCount = 0;
  
  // Check for sensational language
  BIAS_KEYWORDS.sensational.forEach(keyword => {
    if (fullText.includes(keyword.toLowerCase())) {
      sensationalismCount++;
    }
  });
  
  BIAS_KEYWORDS.emotional.forEach(keyword => {
    if (fullText.includes(keyword.toLowerCase())) {
      emotionalCount++;
    }
  });
  
  BIAS_KEYWORDS.absolute.forEach(keyword => {
    if (fullText.includes(keyword.toLowerCase())) {
      absoluteCount++;
    }
  });
  
  // Deduct points for each type of bias
  let score = 100;
  score -= sensationalismCount * 8;
  score -= emotionalCount * 6;
  score -= absoluteCount * 4;
  
  // Check for ALL CAPS (sign of sensationalism)
  const capsWords = article.title.match(/\b[A-Z]{3,}\b/g);
  if (capsWords && capsWords.length > 0) {
    score -= capsWords.length * 10;
  }
  
  // Check for excessive exclamation marks
  const exclamationCount = (article.title.match(/!/g) || []).length;
  score -= exclamationCount * 15;
  
  return Math.max(score, 0);
}

/**
 * Calculate author credibility
 */
function calculateAuthorCredibility(author: string | null): number {
  if (!author) return 50; // Unknown author
  
  // In production, this would check:
  // - Author's publication history
  // - Previous fact-check results
  // - Professional credentials
  // - Social media presence
  
  // Mock implementation
  const hasFullName = author.split(' ').length >= 2;
  return hasFullName ? 75 : 60;
}

/**
 * Detect viral/suspicious sharing patterns
 */
function calculateViralPattern(article: Article): number {
  // In production, this would analyze:
  // - Social media sharing velocity
  // - Bot activity indicators
  // - Geographic spreading patterns
  // - Sharing network characteristics
  
  // Mock implementation based on publication time
  const publishDate = new Date(article.publishedAt);
  const now = new Date();
  const hoursSincePublish = (now.getTime() - publishDate.getTime()) / (1000 * 60 * 60);
  
  // Recent articles get slightly lower initial score (need time to verify)
  if (hoursSincePublish < 2) return 70;
  if (hoursSincePublish < 6) return 80;
  return 85;
}

/**
 * Detect credibility flags
 */
function detectFlags(article: Article, aiAnalysis?: AIAnalysis): string[] {
  const flags: string[] = [];
  
  const fullText = `${article.title || ''} ${article.description || ''}`.toLowerCase();
  const content = article.content || '';
  
  // Check for biased language
  let biasedTerms = 0;
  [...BIAS_KEYWORDS.sensational, ...BIAS_KEYWORDS.emotional].forEach(keyword => {
    if (fullText.includes(keyword.toLowerCase())) {
      biasedTerms++;
    }
  });
  
  if (biasedTerms >= 3) {
    flags.push('biased-language');
  }
  
  // Check for unverified claims
  const hasUnverifiedClaims = /allegedly|reportedly|sources say|unnamed source/i.test(content);
  if (hasUnverifiedClaims) {
    flags.push('unverified-claims');
  }
  
  // Check for missing attribution
  if (!article.author) {
    flags.push('missing-attribution');
  }
  
  // Check for clickbait patterns
  const clickbaitPatterns = [
    /you won't believe/i,
    /shocking/i,
    /what happens next/i,
    /doctors hate/i,
    /one weird trick/i,
  ];
  
  if (clickbaitPatterns.some(pattern => pattern.test(article.title || ''))) {
    flags.push('clickbait-headline');
  }
  
  // Add AI-detected flags
  if (aiAnalysis) {
    if (aiAnalysis.headline_sensationalism.score > 70) {
      flags.push('sensational-headline');
    }
    
    if (aiAnalysis.fact_consistency.contradictions.length > 0) {
      flags.push('contradictory-information');
    }
  }
  
  return flags;
}

/**
 * Determine overall verdict
 */
function determineVerdict(
  score: number,
  flags: string[]
): 'Highly Credible' | 'Credible' | 'Questionable' | 'Not Credible' {
  const criticalFlags = ['contradictory-information', 'fabricated-content'];
  const hasCriticalFlags = flags.some(flag => criticalFlags.includes(flag));
  
  if (hasCriticalFlags || score < 40) return 'Not Credible';
  if (score < 60 || flags.length >= 3) return 'Questionable';
  if (score < 80 || flags.length >= 1) return 'Credible';
  return 'Highly Credible';
}

/**
 * Compare credibility across multiple articles
 */
export function compareArticleCredibility(articles: Article[]): {
  average: number;
  highest: number;
  lowest: number;
  distribution: { high: number; medium: number; low: number };
} {
  const scores = articles.map(article => 
    calculateCredibilityScore(article).overall
  );
  
  const average = Math.round(
    scores.reduce((sum, score) => sum + score, 0) / scores.length
  );
  
  const highest = Math.max(...scores);
  const lowest = Math.min(...scores);
  
  const distribution = {
    high: scores.filter(s => s >= 80).length,
    medium: scores.filter(s => s >= 60 && s < 80).length,
    low: scores.filter(s => s < 60).length,
  };
  
  return { average, highest, lowest, distribution };
}

/**
 * Detect headline sensationalism using AI-like analysis
 */
export function analyzeHeadlineSensationalism(headline: string): {
  score: number;
  indicators: string[];
} {
  const indicators: string[] = [];
  let score = 0;
  
  // Check for excessive punctuation
  const exclamationCount = (headline.match(/!/g) || []).length;
  if (exclamationCount > 0) {
    score += exclamationCount * 20;
    indicators.push(`${exclamationCount} exclamation mark(s)`);
  }
  
  // Check for ALL CAPS words
  const capsWords = headline.match(/\b[A-Z]{3,}\b/g);
  if (capsWords && capsWords.length > 0) {
    score += capsWords.length * 15;
    indicators.push(`${capsWords.length} word(s) in ALL CAPS`);
  }
  
  // Check for sensational keywords
  const sensationalFound: string[] = [];
  BIAS_KEYWORDS.sensational.forEach(keyword => {
    if (headline.toLowerCase().includes(keyword)) {
      sensationalFound.push(keyword);
    }
  });
  
  if (sensationalFound.length > 0) {
    score += sensationalFound.length * 25;
    indicators.push(`Sensational words: ${sensationalFound.join(', ')}`);
  }
  
  // Check for clickbait patterns
  const clickbaitPatterns = [
    { pattern: /you won't believe/i, name: '"You won\'t believe"' },
    { pattern: /what happens next/i, name: '"What happens next"' },
    { pattern: /shocking/i, name: '"Shocking"' },
    { pattern: /this one/i, name: '"This one"' },
  ];
  
  clickbaitPatterns.forEach(({ pattern, name }) => {
    if (pattern.test(headline)) {
      score += 30;
      indicators.push(`Clickbait pattern: ${name}`);
    }
  });
  
  return {
    score: Math.min(score, 100),
    indicators,
  };
}


