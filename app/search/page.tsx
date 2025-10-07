"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SearchBar } from '@/components/search-bar';
import { ArticleCard } from '@/components/article-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Filter,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart3,
  Newspaper
} from 'lucide-react';
import { Article, AnalyzedArticle, CredibilityMetrics } from '@/types';
import { NEWS_CATEGORIES } from '@/lib/constants';

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  
  const [articles, setArticles] = useState<AnalyzedArticle[]>([]);
  const [metrics, setMetrics] = useState<CredibilityMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('relevance');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    if (query || category) {
      searchArticles();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category]);

  const searchArticles = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      let url = '';
      
      if (category) {
        // Category browsing - use the main news endpoint
        console.log('Loading category:', category);
        url = `/api/news?category=${category}&pageSize=20`;
      } else if (query) {
        // Search query - use search endpoint
        console.log('Searching for:', query);
        url = `/api/news/search?q=${encodeURIComponent(query)}`;
      } else {
        // No query or category, show general news
        console.log('Loading general news');
        url = '/api/news?category=general&pageSize=20';
      }

      console.log('Fetching from:', url);
      const response = await fetch(url);
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`Failed to fetch articles: ${response.status}`);
      }

      const data = await response.json();
      console.log('Received data:', data);
      
      // Check if we need to analyze articles (category browsing or no search query)
      if ((category || !query) && data.articles) {
        console.log(`Analyzing ${data.articles.length} articles...`);
        const { calculateCredibilityScore } = await import('@/lib/credibility-scoring');
        const analyzedArticles = data.articles.map((article: Article) => ({
          ...article,
          credibility: calculateCredibilityScore(article),
          similar_articles: [],
          bias_indicators: [],
          fact_checks: [],
        }));
        
        console.log('Analysis complete');
        setArticles(analyzedArticles);
        
        // Calculate metrics
        const credibilityBreakdown = {
          average_score: analyzedArticles.length > 0 ? Math.round(
            analyzedArticles.reduce((sum: number, a: AnalyzedArticle) => sum + a.credibility.overall, 0) / 
            analyzedArticles.length
          ) : 0,
          high_credibility_count: analyzedArticles.filter((a: AnalyzedArticle) => a.credibility.overall >= 80).length,
          medium_credibility_count: analyzedArticles.filter(
            (a: AnalyzedArticle) => a.credibility.overall >= 60 && a.credibility.overall < 80
          ).length,
          low_credibility_count: analyzedArticles.filter((a: AnalyzedArticle) => a.credibility.overall < 60).length,
          total_articles: analyzedArticles.length,
        };
        
        setMetrics(credibilityBreakdown);
      } else {
        // Search results already analyzed
        console.log(`Received ${data.articles?.length || 0} analyzed articles`);
        setArticles(data.articles || []);
        setMetrics(data.credibility_breakdown || null);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Search error details:', err);
      console.error('Error message:', errorMessage);
      setError(`Failed to load articles: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const getSortedArticles = () => {
    const sorted = [...articles];
    
    switch (sortBy) {
      case 'credibility':
        sorted.sort((a, b) => b.credibility.overall - a.credibility.overall);
        break;
      case 'date':
        sorted.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
        break;
      case 'relevance':
      default:
        // Keep original order (relevance)
        break;
    }
    
    return sorted;
  };

  const getFilteredArticles = () => {
    const sorted = getSortedArticles();
    
    switch (filterBy) {
      case 'high':
        return sorted.filter(a => a.credibility.overall >= 80);
      case 'medium':
        return sorted.filter(a => a.credibility.overall >= 60 && a.credibility.overall < 80);
      case 'low':
        return sorted.filter(a => a.credibility.overall < 60);
      case 'all':
      default:
        return sorted;
    }
  };

  const filteredArticles = getFilteredArticles();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-4">
            <SearchBar 
              defaultValue={query}
              showFilters={true}
            />
            
            {(query || category) && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Newspaper className="h-4 w-4" />
                <span>
                  {query 
                    ? `Showing results for "${query}"` 
                    : category 
                    ? `Browsing ${category.charAt(0).toUpperCase() + category.slice(1)} News`
                    : 'Browse news articles'}
                </span>
                {articles.length > 0 && (
                  <>
                    <span>•</span>
                    <span>{articles.length} articles found</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Credibility Metrics */}
            {metrics && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Credibility Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Average Score</span>
                      <span className="text-2xl font-bold text-blue-600">
                        {metrics.average_score}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">High</span>
                      </div>
                      <Badge variant="outline" className="bg-green-50">
                        {metrics.high_credibility_count}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <span className="text-sm">Medium</span>
                      </div>
                      <Badge variant="outline" className="bg-amber-50">
                        {metrics.medium_credibility_count}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-red-600" />
                        <span className="text-sm">Low</span>
                      </div>
                      <Badge variant="outline" className="bg-red-50">
                        {metrics.low_credibility_count}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Browse by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {NEWS_CATEGORIES.map((cat) => (
                    <Button
                      key={cat}
                      variant={category === cat ? 'default' : 'ghost'}
                      className="w-full justify-start"
                      asChild
                    >
                      <a href={`/search?category=${cat}`}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </a>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Credibility Level
                  </label>
                  <Select value={filterBy} onValueChange={setFilterBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Articles</SelectItem>
                      <SelectItem value="high">High (80+)</SelectItem>
                      <SelectItem value="medium">Medium (60-79)</SelectItem>
                      <SelectItem value="low">Low (&lt;60)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Sort By
                  </label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Relevance</SelectItem>
                      <SelectItem value="credibility">Credibility</SelectItem>
                      <SelectItem value="date">Date</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {isLoading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="h-96 animate-pulse bg-gray-100" />
                ))}
              </div>
            ) : filteredArticles.length > 0 ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {filteredArticles.length} Article{filteredArticles.length !== 1 ? 's' : ''}
                    </h2>
                    {category && (
                      <p className="text-sm text-gray-600 mt-1">
                        {category.charAt(0).toUpperCase() + category.slice(1)} news articles
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {filteredArticles.map((article) => (
                    <ArticleCard 
                      key={article.url} 
                      article={article}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <Newspaper className="h-8 w-8 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">No articles found</h3>
                    <p className="text-gray-600">
                      {query || category 
                        ? 'Try adjusting your search or filters'
                        : 'Start by searching for news or selecting a category'}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}

