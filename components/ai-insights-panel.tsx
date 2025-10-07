"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, AlertTriangle, CheckCircle, Brain, Info } from 'lucide-react';

interface AIInsightsPanelProps {
  insights?: {
    summary?: string;
    verdict?: string;
    red_flags?: string[];
    credibility_factors?: {
      language_quality: number;
      citation_quality: number;
      emotional_manipulation: number;
      logical_coherence: number;
    };
    bias_assessment?: {
      political_leaning: string;
      objectivity_score: number;
      loaded_language: string[];
      recommendations: string;
    };
    fact_check?: {
      key_claims: Array<{
        claim: string;
        verifiable: boolean;
        credibility: string;
      }>;
      unsupported_claims: string[];
    };
  };
}

export function AIInsightsPanel({ insights }: AIInsightsPanelProps) {
  if (!insights) {
    return (
      <Alert>
        <Brain className="h-4 w-4" />
        <AlertTitle>AI Analysis Loading</AlertTitle>
        <AlertDescription>
          Gemini AI is analyzing this article. This may take a few moments...
        </AlertDescription>
      </Alert>
    );
  }

  const getVerdictColor = (verdict?: string) => {
    switch (verdict?.toLowerCase()) {
      case 'highly-credible':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'credible':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'questionable':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'not-credible':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-4">
      {/* AI Summary */}
      {insights.summary && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Gemini AI Analysis Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-700 leading-relaxed">
              {insights.summary}
            </p>
            {insights.verdict && (
              <div className="mt-3">
                <Badge className={getVerdictColor(insights.verdict)} variant="outline">
                  AI Verdict: {insights.verdict.replace(/-/g, ' ').toUpperCase()}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Red Flags */}
      {insights.red_flags && insights.red_flags.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>AI-Detected Red Flags</AlertTitle>
          <AlertDescription>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {insights.red_flags.map((flag, index) => (
                <li key={index} className="text-sm">{flag}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Credibility Factors */}
      {insights.credibility_factors && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Credibility Factors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Language Quality</span>
                  <span className="font-medium">{insights.credibility_factors.language_quality}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${insights.credibility_factors.language_quality}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Citation Quality</span>
                  <span className="font-medium">{insights.credibility_factors.citation_quality}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${insights.credibility_factors.citation_quality}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Logical Coherence</span>
                  <span className="font-medium">{insights.credibility_factors.logical_coherence}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: `${insights.credibility_factors.logical_coherence}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Emotional Manipulation</span>
                  <span className="font-medium">{insights.credibility_factors.emotional_manipulation}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${insights.credibility_factors.emotional_manipulation}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bias Assessment */}
      {insights.bias_assessment && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Bias Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Political Leaning:</span>
              <Badge variant="outline">
                {insights.bias_assessment.political_leaning.toUpperCase()}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Objectivity Score:</span>
              <span className="text-lg font-bold text-blue-600">
                {insights.bias_assessment.objectivity_score}/100
              </span>
            </div>
            
            {insights.bias_assessment.loaded_language && 
             insights.bias_assessment.loaded_language.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">Loaded Language Detected:</p>
                <div className="flex flex-wrap gap-1">
                  {insights.bias_assessment.loaded_language.slice(0, 5).map((phrase, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {phrase}
                    </Badge>
                  ))}
                  {insights.bias_assessment.loaded_language.length > 5 && (
                    <Badge variant="secondary" className="text-xs">
                      +{insights.bias_assessment.loaded_language.length - 5} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
            
            {insights.bias_assessment.recommendations && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  {insights.bias_assessment.recommendations}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* Fact Check */}
      {insights.fact_check && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              AI Fact-Check Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.fact_check.key_claims && 
             insights.fact_check.key_claims.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">Key Claims Identified:</p>
                <div className="space-y-2">
                  {insights.fact_check.key_claims.slice(0, 3).map((claim, index) => (
                    <div key={index} className="p-2 bg-gray-50 rounded border">
                      <p className="text-sm">{claim.claim}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge 
                          variant="outline" 
                          className={
                            claim.credibility === 'high' ? 'bg-green-50' :
                            claim.credibility === 'medium' ? 'bg-yellow-50' :
                            'bg-red-50'
                          }
                        >
                          {claim.verifiable ? 'Verifiable' : 'Needs Verification'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {insights.fact_check.unsupported_claims && 
             insights.fact_check.unsupported_claims.length > 0 && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Unsupported Claims</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside mt-1 text-sm">
                    {insights.fact_check.unsupported_claims.slice(0, 3).map((claim, index) => (
                      <li key={index}>{claim}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* Powered by badge */}
      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-2">
        <Sparkles className="h-3 w-3" />
        <span>Powered by Google Gemini AI</span>
      </div>
    </div>
  );
}

