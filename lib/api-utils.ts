import { Article, NewsAPIResponse } from '@/types';

const NEWS_API_KEY = process.env.NEWS_API_KEY || process.env.NEXT_PUBLIC_NEWS_API_KEY;

/**
 * Fetch news from NewsAPI
 */
export async function fetchNews(params: {
  query?: string;
  category?: string;
  country?: string;
  from?: string;
  to?: string;
  sources?: string;
  pageSize?: number;
  page?: number;
}): Promise<NewsAPIResponse> {
  const {
    query,
    category,
    country = 'us',
    from,
    to,
    sources,
    pageSize = 20,
    page = 1,
  } = params;

  // Build query parameters
  const queryParams = new URLSearchParams();
  
  if (query) {
    queryParams.append('q', query);
  }
  
  if (category && !query && !sources) {
    queryParams.append('category', category);
  }
  
  if (country && !query && !sources) {
    queryParams.append('country', country);
  }
  
  if (from) {
    queryParams.append('from', from);
  }
  
  if (to) {
    queryParams.append('to', to);
  }
  
  if (sources) {
    queryParams.append('sources', sources);
  }
  
  queryParams.append('pageSize', pageSize.toString());
  queryParams.append('page', page.toString());
  
  if (!NEWS_API_KEY) {
    console.error('❌ NEWS_API_KEY is not set!');
    throw new Error('NEWS_API_KEY environment variable is required');
  }
  
  queryParams.append('apiKey', NEWS_API_KEY);

  // Determine endpoint
  const endpoint = query || from || to || sources
    ? 'everything'
    : 'top-headlines';

  try {
    const url = `https://newsapi.org/v2/${endpoint}?${queryParams.toString()}`;
    console.log('🔍 Fetching from NewsAPI:', endpoint, 'with params:', Object.fromEntries(queryParams));
    
    const response = await fetch(url, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      console.error('❌ NewsAPI error:', response.status, errorData);
      throw new Error(`NewsAPI error: ${errorData.message || response.statusText}`);
    }

    const data: NewsAPIResponse = await response.json();
    console.log('✅ NewsAPI success:', data.totalResults, 'articles found');
    return data;
  } catch (error) {
    console.error('❌ Error fetching news:', error);
    throw error;
  }
}

/**
 * Search for news articles
 */
export async function searchNews(
  searchTerm: string,
  options?: {
    from?: Date;
    to?: Date;
    sources?: string[];
    pageSize?: number;
  }
): Promise<Article[]> {
  const params: {
    query: string;
    pageSize: number;
    from?: string;
    to?: string;
    sources?: string;
  } = {
    query: searchTerm,
    pageSize: options?.pageSize || 20,
  };

  if (options?.from) {
    params.from = options.from.toISOString().split('T')[0];
  }

  if (options?.to) {
    params.to = options.to.toISOString().split('T')[0];
  }

  if (options?.sources && options.sources.length > 0) {
    params.sources = options.sources.join(',');
  }

  const response = await fetchNews(params);
  return response.articles;
}

/**
 * Get top headlines
 */
export async function getTopHeadlines(
  category?: string,
  country: string = 'us'
): Promise<Article[]> {
  const response = await fetchNews({
    category,
    country,
    pageSize: 20,
  });
  
  return response.articles;
}

/**
 * Get news by source
 */
export async function getNewsBySource(
  sourceId: string,
  pageSize: number = 10
): Promise<Article[]> {
  const response = await fetchNews({
    sources: sourceId,
    pageSize,
  });
  
  return response.articles;
}

/**
 * Find similar articles (cross-verification)
 */
export async function findSimilarArticles(
  article: Article,
  limit: number = 5
): Promise<Article[]> {
  // Extract key terms from title (simplified implementation)
  const keywords = article.title
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(' ')
    .filter(word => word.length > 4)
    .slice(0, 3)
    .join(' ');

  if (!keywords) return [];

  try {
    const response = await fetchNews({
      query: keywords,
      pageSize: limit + 5, // Get more to filter out the original
    });

    // Filter out the original article and return similar ones
    return response.articles
      .filter(a => a.url !== article.url)
      .slice(0, limit);
  } catch (error) {
    console.error('Error finding similar articles:', error);
    return [];
  }
}

/**
 * Get trending topics
 */
export async function getTrendingTopics(): Promise<string[]> {
  // In production, this would analyze trending keywords
  // For now, return common trending categories
  return [
    'technology',
    'politics',
    'business',
    'health',
    'science',
    'climate',
    'elections',
    'economy',
  ];
}

/**
 * Format date for API
 */
export function formatDateForAPI(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generate cache key for news queries
 */
export function generateCacheKey(params: Record<string, string | number | boolean | undefined>): string {
  return Object.keys(params)
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join('&');
}

