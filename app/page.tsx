"use client";

import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/search-bar';
import { ArticleCard } from '@/components/article-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Search, 
  TrendingUp, 
  CheckCircle,
  BarChart3,
  Newspaper,
  Brain,
  Globe
} from 'lucide-react';
import Link from 'next/link';
import { AnalyzedArticle, Article } from '@/types';
import { calculateCredibilityScore } from '@/lib/credibility-scoring';

export default function HomePage() {
  const [featuredArticles, setFeaturedArticles] = useState<AnalyzedArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const response = await fetch('/api/news?category=general&pageSize=6');
        const data = await response.json();
        
        const analyzed: AnalyzedArticle[] = data.articles.map((article: Article) => ({
          ...article,
          credibility: calculateCredibilityScore(article),
          similar_articles: [],
          bias_indicators: [],
          fact_checks: [],
        }));
        
        setFeaturedArticles(analyzed);
      } catch (error) {
        console.error('Failed to load featured articles:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadFeatured();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm">
                <Shield className="h-4 w-4 mr-2 inline" />
                AI-Powered News Verification
              </Badge>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Discover Truth in News
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto">
              Advanced credibility analysis, fake news detection, and bias identification 
              to help you navigate the information landscape
            </p>

            <div className="max-w-2xl mx-auto">
              <SearchBar 
                placeholder="Search for news to verify..."
                size="lg"
              />
            </div>

            <div className="flex justify-center gap-4 text-sm text-blue-100">
              <span className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                Real-time Analysis
              </span>
              <span className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                Multi-source Verification
              </span>
              <span className="flex items-center gap-1">
                <Brain className="h-4 w-4" />
                AI-Powered Detection
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How We Verify News
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our sophisticated AI system analyzes multiple factors to give you 
            a comprehensive credibility score
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-blue-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Source Reliability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Comprehensive database of news sources with historical accuracy ratings 
                and transparency scores
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-green-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                <Search className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">Cross-Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Compares stories across multiple sources to identify 
                contradictions and verify facts
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-amber-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-2">
                <Brain className="h-6 w-6 text-amber-600" />
              </div>
              <CardTitle className="text-lg">Bias Detection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                AI-powered analysis of language patterns, sentiment, 
                and political leaning indicators
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-purple-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle className="text-lg">Credibility Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Comprehensive 0-100 score based on multiple factors 
                including source trust and fact consistency
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Live Metrics */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Real-Time Verification Metrics
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">92%</div>
                  <p className="text-sm text-gray-600">Average Credibility Score</p>
                  <p className="text-xs text-gray-500 mt-1">From trusted sources</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
                  <p className="text-sm text-gray-600">Verified Sources</p>
                  <p className="text-xs text-gray-500 mt-1">Premium tier outlets</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">1000+</div>
                  <p className="text-sm text-gray-600">Articles Analyzed</p>
                  <p className="text-xs text-gray-500 mt-1">Daily verification</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">6</div>
                  <p className="text-sm text-gray-600">Analysis Factors</p>
                  <p className="text-xs text-gray-500 mt-1">Comprehensive scoring</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Today&apos;s Verified Stories
            </h2>
            <p className="text-gray-600">
              Latest news analyzed for credibility and accuracy
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/search">
              View All
              <TrendingUp className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-96 animate-pulse bg-gray-100" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <ArticleCard 
                key={article.url} 
                article={article}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-blue-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Globe className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">
            Start Verifying News Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who rely on our AI-powered verification 
            system for accurate news analysis
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/search">
                <Search className="mr-2 h-5 w-5" />
                Search News
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10" asChild>
              <Link href="/sources">
                <Newspaper className="mr-2 h-5 w-5" />
                View Sources
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">News Verifier</h3>
              <p className="text-sm">
                AI-powered platform for news verification and credibility analysis
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm">
                <li>News Search</li>
                <li>Credibility Analysis</li>
                <li>Source Database</li>
                <li>Bias Detection</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>How It Works</li>
                <li>Methodology</li>
                <li>Media Literacy</li>
                <li>API Access</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm">
                <li>Our Mission</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 News Verifier. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
