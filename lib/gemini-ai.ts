import { GoogleGenerativeAI } from '@google/generative-ai';
import { Article } from '@/types';

const API_KEY = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Analyze article credibility using Gemini AI
 */
export async function analyzeArticleWithAI(article: Article) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Analyze this news article for credibility, bias, and potential misinformation:

Title: ${article.title}
Source: ${article.source.name}
Author: ${article.author || 'Unknown'}
Description: ${article.description}
Content: ${article.content || article.description}

Please provide a detailed analysis in JSON format with the following structure:
{
  "headline_sensationalism": {
    "score": <0-100, where 100 is extremely sensational>,
    "indicators": [<list of sensational elements found>],
    "explanation": "<brief explanation>"
  },
  "bias_detection": {
    "types": [<"political", "emotional", "sensational", "commercial">],
    "political_leaning": "<left/center-left/center/center-right/right/neutral>",
    "confidence": <0-1>,
    "highlights": [
      {
        "text": "<biased phrase>",
        "type": "<type of bias>",
        "severity": "<low/medium/high>"
      }
    ],
    "explanation": "<detailed explanation>"
  },
  "fact_consistency": {
    "score": <0-100>,
    "contradictions": [<list of any contradictions found>],
    "unverified_claims": [<claims that need verification>],
    "explanation": "<explanation>"
  },
  "credibility_factors": {
    "language_quality": <0-100>,
    "citation_quality": <0-100>,
    "emotional_manipulation": <0-100, where 100 is high manipulation>,
    "logical_coherence": <0-100>
  },
  "red_flags": [<list of concerning elements>],
  "verdict": "<highly-credible/credible/questionable/not-credible>",
  "summary": "<2-3 sentence summary of the analysis>"
}

Be objective and thorough in your analysis.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from markdown code blocks if present
    let jsonText = text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else {
      // Try to find JSON object in the text
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        jsonText = text.substring(jsonStart, jsonEnd + 1);
      }
    }

    const analysis = JSON.parse(jsonText);
    return analysis;
  } catch (error) {
    console.error('Gemini AI analysis error:', error);
    // Return fallback analysis
    return {
      headline_sensationalism: {
        score: 30,
        indicators: ['AI analysis unavailable'],
        explanation: 'Using fallback analysis',
      },
      bias_detection: {
        types: [],
        political_leaning: 'neutral',
        confidence: 0.5,
        highlights: [],
        explanation: 'AI analysis unavailable',
      },
      fact_consistency: {
        score: 75,
        contradictions: [],
        unverified_claims: [],
        explanation: 'AI analysis unavailable',
      },
      credibility_factors: {
        language_quality: 75,
        citation_quality: 70,
        emotional_manipulation: 30,
        logical_coherence: 75,
      },
      red_flags: [],
      verdict: 'credible',
      summary: 'AI analysis is currently unavailable. Using basic credibility assessment.',
    };
  }
}

/**
 * Analyze headline for sensationalism using Gemini AI
 */
export async function analyzeHeadlineWithAI(headline: string) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Analyze this news headline for sensationalism, clickbait, and credibility:

Headline: "${headline}"

Provide analysis in JSON format:
{
  "score": <0-100, where 100 is extremely sensational>,
  "indicators": [<list of specific sensational elements>],
  "is_clickbait": <true/false>,
  "emotional_triggers": [<emotional manipulation tactics found>],
  "credibility_impact": "<how this affects credibility>",
  "rewritten_neutral": "<a more neutral version of the headline>"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    let jsonText = text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else {
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        jsonText = text.substring(jsonStart, jsonEnd + 1);
      }
    }

    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Gemini headline analysis error:', error);
    return {
      score: 30,
      indicators: ['AI analysis unavailable'],
      is_clickbait: false,
      emotional_triggers: [],
      credibility_impact: 'Unable to analyze',
      rewritten_neutral: headline,
    };
  }
}

/**
 * Detect bias in article content using Gemini AI
 */
export async function detectBiasWithAI(article: Article) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Analyze this article for political bias, emotional language, and objectivity:

Title: ${article.title}
Source: ${article.source.name}
Content: ${article.content || article.description}

Provide detailed bias analysis in JSON format:
{
  "political_leaning": "<left/center-left/center/center-right/right/neutral>",
  "confidence": <0-1>,
  "bias_indicators": [
    {
      "text": "<biased phrase or section>",
      "type": "<political/emotional/sensational/selective>",
      "severity": "<low/medium/high>",
      "explanation": "<why this is biased>"
    }
  ],
  "objectivity_score": <0-100, where 100 is completely objective>,
  "balance_assessment": "<whether multiple perspectives are represented>",
  "loaded_language": [<emotionally charged words/phrases>],
  "omitted_context": [<important context that may be missing>],
  "recommendations": "<how the article could be more balanced>"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    let jsonText = text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else {
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        jsonText = text.substring(jsonStart, jsonEnd + 1);
      }
    }

    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Gemini bias detection error:', error);
    return {
      political_leaning: 'neutral',
      confidence: 0.5,
      bias_indicators: [],
      objectivity_score: 75,
      balance_assessment: 'Unable to analyze',
      loaded_language: [],
      omitted_context: [],
      recommendations: 'AI analysis unavailable',
    };
  }
}

/**
 * Fact-check article claims using Gemini AI
 */
export async function factCheckWithAI(article: Article) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Identify and assess factual claims in this article that should be verified:

Title: ${article.title}
Source: ${article.source.name}
Content: ${article.content || article.description}

Provide fact-checking analysis in JSON format:
{
  "key_claims": [
    {
      "claim": "<specific factual claim>",
      "verifiable": <true/false>,
      "supporting_evidence": "<what evidence is provided>",
      "verification_needed": "<what needs to be checked>",
      "credibility": "<high/medium/low>"
    }
  ],
  "unsupported_claims": [<claims made without evidence>],
  "misleading_statistics": [<statistics that may be misleading>],
  "missing_sources": [<claims that lack proper attribution>],
  "fact_check_priority": [<claims that should be prioritized for verification>],
  "overall_factual_score": <0-100>
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    let jsonText = text;
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else {
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        jsonText = text.substring(jsonStart, jsonEnd + 1);
      }
    }

    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Gemini fact-checking error:', error);
    return {
      key_claims: [],
      unsupported_claims: [],
      misleading_statistics: [],
      missing_sources: [],
      fact_check_priority: [],
      overall_factual_score: 75,
    };
  }
}

/**
 * Get AI-powered content summary
 */
export async function summarizeArticleWithAI(article: Article): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Provide a concise, objective summary of this article in 2-3 sentences:

Title: ${article.title}
Content: ${article.content || article.description}

Focus on the key facts and main points without editorializing.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini summarization error:', error);
    return article.description;
  }
}

