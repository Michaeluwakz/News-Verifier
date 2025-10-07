"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CredibilityMeter } from '@/components/credibility-meter';
import { TrustBadge } from '@/components/trust-badge';
import { BiasIndicator } from '@/components/bias-indicator';
import { 
  ExternalLink, 
  Calendar, 
  User, 
  Share2,
  Bookmark,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Info,
  TrendingUp
} from 'lucide-react';
import { AnalyzedArticle, AIAnalysis } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { getSourceReliability } from '@/lib/source-reliability';
import Image from 'next/image';
import Link from 'next/link';

export default function ArticleAnalysisPage() {
  const params = useParams();
  const articleUrl = decodeURIComponent(params.url as string);
  
  const [article, setArticle] = useState<AnalyzedArticle | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadArticleAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleUrl]);

  const loadArticleAnalysis = async () => {
    try {
      console.log('Loading article:', articleUrl);
      
      // Extract search terms from the URL
      const urlParts = articleUrl.split('/');
      const searchQuery = urlParts[urlParts.length - 1]?.split('-').slice(0, 3).join(' ') || 
                         urlParts[urlParts.length - 2] || 
                         'news';
      
      console.log('Search query:', searchQuery);
      
      const response = await fetch(`/api/news/search?q=${encodeURIComponent(searchQuery)}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Search API error:', errorText);
        throw new Error(`Failed to load article: ${response.status}`);
      }

      const data = await response.json();
      console.log('Search results:', data.articles?.length, 'articles found');
      
      // Try to find exact match, or use first result
      const foundArticle = data.articles?.find((a: AnalyzedArticle) => 
        a.url === articleUrl
      ) || data.articles?.[0];

      if (!foundArticle) {
        console.error('No articles found in search results');
        throw new Error('Article not found. Try searching for it from the home page.');
      }

      console.log('Found article:', foundArticle.title);
      setArticle(foundArticle);

      // Fetch AI analysis (with timeout and error handling)
      console.log('Starting Gemini AI analysis...');
      
      const analysisResponse = await Promise.race([
        fetch('/api/news/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(foundArticle),
        }),
        new Promise<Response>((_, reject) => 
          setTimeout(() => reject(new Error('Analysis timeout')), 30000)
        )
      ]);

      if (analysisResponse.ok) {
        const analysisData = await analysisResponse.json();
        console.log('AI analysis complete:', analysisData);
        setAiAnalysis(analysisData.ai_analysis);
        setArticle(analysisData.article);
      } else {
        console.warn('AI analysis failed, using basic analysis');
        // Use the basic analysis we already have
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Article analysis error:', errorMessage, err);
      setError(`Failed to load article: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Analyzing article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {error || 'Article not found'}
              </AlertDescription>
            </Alert>
            <Button asChild className="w-full mt-4">
              <Link href="/search">Back to Search</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sourceData = getSourceReliability(article.source.name);
  const publishedDate = new Date(article.publishedAt);
  const timeAgo = formatDistanceToNow(publishedDate, { addSuffix: true });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link href="/search" className="hover:text-blue-600">Search</Link>
            <span>/</span>
            <span>Article Analysis</span>
          </div>
          
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900 flex-1">
              Article Credibility Analysis
            </h1>
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Article Header */}
            <Card>
              <CardContent className="pt-6">
                {article.urlToImage && (
                  <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
                    <Image
                      src={article.urlToImage}
                      alt={article.title}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                <h2 className="text-2xl font-bold mb-4">{article.title}</h2>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{article.source.name}</span>
                    <TrustBadge 
                      score={sourceData?.credibility_score || 50}
                      sourceName={article.source.name}
                      size="sm"
                      showLabel={false}
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{timeAgo}</span>
                  </div>
                  {article.author && (
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {article.description}
                </p>

                {article.content && (
                  <div className="prose max-w-none">
                    <p className="text-gray-700">{article.content}</p>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <Button asChild>
                    <a 
                      href={article.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Read Full Article
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Tabs */}
            <Tabs defaultValue="credibility" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="credibility" className="flex-1">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Credibility
                </TabsTrigger>
                <TabsTrigger value="bias" className="flex-1">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Bias Analysis
                </TabsTrigger>
                <TabsTrigger value="facts" className="flex-1">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Fact Checks
                </TabsTrigger>
              </TabsList>

              <TabsContent value="credibility">
                <CredibilityMeter score={article.credibility} showDetails />
              </TabsContent>

              <TabsContent value="bias">
                <BiasIndicator 
                  politicalLeaning={sourceData?.political_leaning}
                  biasIndicators={article.bias_indicators}
                  showDetails
                />
                
                {aiAnalysis && aiAnalysis.headline_sensationalism.score > 50 && (
                  <Alert className="mt-4">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Sensational Headline Detected</AlertTitle>
                    <AlertDescription>
                      This headline shows signs of sensationalism (Score: {aiAnalysis.headline_sensationalism.score}/100)
                      <ul className="list-disc list-inside mt-2">
                        {aiAnalysis.headline_sensationalism.indicators.map((indicator, i) => (
                          <li key={i} className="text-sm">{indicator}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}
              </TabsContent>

              <TabsContent value="facts">
                <Card>
                  <CardHeader>
                    <CardTitle>Fact-Checking Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {article.fact_checks.length > 0 ? (
                      <div className="space-y-4">
                        {article.fact_checks.map((check, index) => (
                          <div key={index} className="border-l-4 border-blue-500 pl-4">
                            <p className="font-medium">{check.claim}</p>
                            <p className="text-sm text-gray-600 mt-1">
                              Verdict: <span className="font-medium">{check.verdict}</span>
                            </p>
                            <a 
                              href={check.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1 mt-1"
                            >
                              Source: {check.source}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Info className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">
                          No fact-checks available for this article yet.
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                          Check back later or verify claims manually.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Score */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Overall Credibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`text-5xl font-bold mb-2 ${
                    article.credibility.overall >= 80 ? 'text-green-600' :
                    article.credibility.overall >= 60 ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {article.credibility.overall}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">out of 100</p>
                  <Badge className={
                    article.credibility.verdict === 'Highly Credible' ? 'bg-green-100 text-green-800 border-green-300' :
                    article.credibility.verdict === 'Credible' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                    article.credibility.verdict === 'Questionable' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                    'bg-red-100 text-red-800 border-red-300'
                  } variant="outline">
                    {article.credibility.verdict}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Source Info */}
            {sourceData && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Source Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Name</p>
                    <p className="font-medium">{sourceData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Credibility Score</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-blue-600">
                        {sourceData.credibility_score}
                      </span>
                      <span className="text-sm text-gray-500">/100</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Tier</p>
                    <Badge variant="outline">
                      {sourceData.tier.charAt(0).toUpperCase() + sourceData.tier.slice(1)}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Political Leaning</p>
                    <BiasIndicator politicalLeaning={sourceData.political_leaning} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Ownership</p>
                    <p className="text-sm">{sourceData.ownership}</p>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/sources">View All Sources</Link>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Warnings */}
            {article.credibility.flags.length > 0 && (
              <Card className="border-amber-300 bg-amber-50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-600" />
                    Credibility Flags
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {article.credibility.flags.map((flag, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-1.5" />
                        <p className="text-sm text-amber-900">
                          {flag.replace(/-/g, ' ').charAt(0).toUpperCase() + flag.replace(/-/g, ' ').slice(1)}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Verification Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Check multiple sources for the same story</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Look for original sources and citations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Verify author credentials and expertise</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Check publication date for timeliness</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

