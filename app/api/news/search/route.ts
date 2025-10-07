import { NextRequest, NextResponse } from 'next/server';
import { searchNews } from '@/lib/api-utils';
import { calculateCredibilityScore } from '@/lib/credibility-scoring';
import { AnalyzedArticle } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');
    
    if (!query) {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      );
    }

    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const sources = searchParams.get('sources');
    
    const options: {
      from?: Date;
      to?: Date;
      sources?: string[];
    } = {};
    
    if (from) options.from = new Date(from);
    if (to) options.to = new Date(to);
    if (sources) options.sources = sources.split(',');

    const articles = await searchNews(query, options);
    
    // Analyze each article for credibility
    const analyzedArticles: AnalyzedArticle[] = articles.map(article => {
      const credibility = calculateCredibilityScore(article);
      
      return {
        ...article,
        credibility,
        similar_articles: [], // Would be populated by cross-verification
        bias_indicators: [],
        fact_checks: [],
      };
    });

    // Calculate aggregate metrics
    const credibilityBreakdown = {
      average_score: Math.round(
        analyzedArticles.reduce((sum, a) => sum + a.credibility.overall, 0) / 
        analyzedArticles.length
      ),
      high_credibility_count: analyzedArticles.filter(a => a.credibility.overall >= 80).length,
      medium_credibility_count: analyzedArticles.filter(
        a => a.credibility.overall >= 60 && a.credibility.overall < 80
      ).length,
      low_credibility_count: analyzedArticles.filter(a => a.credibility.overall < 60).length,
      total_articles: analyzedArticles.length,
    };

    return NextResponse.json({
      articles: analyzedArticles,
      credibility_breakdown: credibilityBreakdown,
      total: analyzedArticles.length,
    });
  } catch (error) {
    console.error('Search API Error:', error);
    return NextResponse.json(
      { error: 'Failed to search news' },
      { status: 500 }
    );
  }
}

