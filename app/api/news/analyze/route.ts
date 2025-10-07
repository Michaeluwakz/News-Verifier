import { NextRequest, NextResponse } from 'next/server';
import { calculateCredibilityScore, analyzeHeadlineSensationalism } from '@/lib/credibility-scoring';
import { analyzeArticleWithAI, detectBiasWithAI, factCheckWithAI } from '@/lib/gemini-ai';
import { Article, AnalyzedArticle, AIAnalysis } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const article: Article = await request.json();
    
    if (!article || !article.title) {
      return NextResponse.json(
        { error: 'Invalid article data' },
        { status: 400 }
      );
    }

    // Perform AI analysis using Gemini
    console.log('🤖 Starting Gemini AI analysis for:', article.title);
    
    const [geminiAnalysis, biasAnalysis, factCheck] = await Promise.allSettled([
      analyzeArticleWithAI(article),
      detectBiasWithAI(article),
      factCheckWithAI(article),
    ]);

    // Extract results or use fallbacks
    const aiAnalysisData = geminiAnalysis.status === 'fulfilled' 
      ? geminiAnalysis.value 
      : null;
    
    const biasData = biasAnalysis.status === 'fulfilled'
      ? biasAnalysis.value
      : null;
    
    const factCheckData = factCheck.status === 'fulfilled'
      ? factCheck.value
      : null;

    // Build comprehensive AI analysis
    const aiAnalysis: AIAnalysis = {
      headline_sensationalism: aiAnalysisData?.headline_sensationalism || {
        score: analyzeHeadlineSensationalism(article.title).score,
        indicators: analyzeHeadlineSensationalism(article.title).indicators,
      },
      bias_detection: {
        type: biasData?.bias_indicators?.map((b: { type: string }) => b.type) || [],
        confidence: biasData?.confidence || 0.75,
        highlights: biasData?.bias_indicators?.map((b: { text: string; type: string; severity: string }) => ({
          text: b.text,
          type: b.type,
          severity: b.severity as 'low' | 'medium' | 'high',
        })) || [],
      },
      fact_consistency: {
        score: factCheckData?.overall_factual_score || 
               aiAnalysisData?.fact_consistency?.score || 75,
        contradictions: factCheckData?.unsupported_claims || 
                       aiAnalysisData?.fact_consistency?.contradictions || [],
      },
    };

    console.log('✅ Gemini AI analysis complete. Overall verdict:', aiAnalysisData?.verdict);

    // Calculate credibility score with AI insights
    const credibility = calculateCredibilityScore(article, aiAnalysis);
    
    // Build analyzed article with AI insights
    const analyzedArticle: AnalyzedArticle = {
      ...article,
      credibility,
      similar_articles: [],
      bias_indicators: biasData?.bias_indicators?.map((b: { 
        text: string; 
        type: string; 
        severity: string;
        explanation: string;
      }) => ({
        type: b.type as 'political' | 'sensational' | 'emotional' | 'misleading',
        severity: b.severity as 'low' | 'medium' | 'high',
        description: b.explanation,
        location: 'Article content',
      })) || [],
      fact_checks: factCheckData?.key_claims?.map((claim: {
        claim: string;
        credibility: string;
        supporting_evidence: string;
      }) => ({
        claim: claim.claim,
        verdict: claim.credibility,
        source: 'Gemini AI Analysis',
        url: '',
      })) || [],
    };

    return NextResponse.json({
      article: analyzedArticle,
      ai_analysis: aiAnalysis,
      gemini_insights: {
        summary: aiAnalysisData?.summary,
        verdict: aiAnalysisData?.verdict,
        red_flags: aiAnalysisData?.red_flags || [],
        credibility_factors: aiAnalysisData?.credibility_factors,
        bias_assessment: biasData,
        fact_check: factCheckData,
      },
    });
  } catch (error) {
    console.error('Analysis API Error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze article' },
      { status: 500 }
    );
  }
}


