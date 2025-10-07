"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrustBadge } from '@/components/trust-badge';
import { BiasIndicator } from '@/components/bias-indicator';
import { 
  Search, 
  Shield,
  ExternalLink,
  Info,
  CheckCircle,
  XCircle,
  BarChart3
} from 'lucide-react';
import { SourceReliability } from '@/types';
import { sourceReliabilityDatabase } from '@/lib/source-reliability';
import Link from 'next/link';

export default function SourcesPage() {
  const [sources, setSources] = useState<SourceReliability[]>([]);
  const [filteredSources, setFilteredSources] = useState<SourceReliability[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [leaningFilter, setLeaningFilter] = useState('all');
  const [sortBy, setSortBy] = useState('credibility');

  useEffect(() => {
    // Load sources from database
    setSources(sourceReliabilityDatabase);
    setFilteredSources(sourceReliabilityDatabase);
  }, []);

  useEffect(() => {
    filterAndSortSources();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, tierFilter, leaningFilter, sortBy, sources]);

  const filterAndSortSources = () => {
    let filtered = [...sources];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(source =>
        source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        source.domain.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply tier filter
    if (tierFilter !== 'all') {
      filtered = filtered.filter(source => source.tier === tierFilter);
    }

    // Apply political leaning filter
    if (leaningFilter !== 'all') {
      filtered = filtered.filter(source => source.political_leaning === leaningFilter);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'credibility':
          return b.credibility_score - a.credibility_score;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'accuracy':
          return b.historical_accuracy - a.historical_accuracy;
        default:
          return 0;
      }
    });

    setFilteredSources(filtered);
  };

  const getStats = () => {
    const total = sources.length;
    const premium = sources.filter(s => s.tier === 'premium').length;
    const avgCredibility = Math.round(
      sources.reduce((sum, s) => sum + s.credibility_score, 0) / total
    );
    const highCredibility = sources.filter(s => s.credibility_score >= 85).length;

    return { total, premium, avgCredibility, highCredibility };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-8 w-8" />
            <h1 className="text-4xl font-bold">Source Reliability Database</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Comprehensive ratings and analysis of news sources based on credibility, 
            accuracy, and transparency
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
              <p className="text-sm text-gray-600">Total Sources</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{stats.premium}</div>
              <p className="text-sm text-gray-600">Premium Tier</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{stats.avgCredibility}</div>
              <p className="text-sm text-gray-600">Avg. Credibility</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">{stats.highCredibility}</div>
              <p className="text-sm text-gray-600">Highly Trusted</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search sources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Select value={tierFilter} onValueChange={setTierFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="questionable">Questionable</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="credibility">Credibility Score</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="accuracy">Historical Accuracy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <Button
                variant={leaningFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('all')}
              >
                All
              </Button>
              <Button
                variant={leaningFilter === 'left' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('left')}
              >
                Left
              </Button>
              <Button
                variant={leaningFilter === 'center-left' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('center-left')}
              >
                Center-Left
              </Button>
              <Button
                variant={leaningFilter === 'center' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('center')}
              >
                Center
              </Button>
              <Button
                variant={leaningFilter === 'center-right' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('center-right')}
              >
                Center-Right
              </Button>
              <Button
                variant={leaningFilter === 'right' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLeaningFilter('right')}
              >
                Right
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sources List */}
        <div className="space-y-4">
          {filteredSources.map((source) => (
            <Card key={source.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-12 gap-6">
                  {/* Source Info */}
                  <div className="md:col-span-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold">{source.name}</h3>
                          <TrustBadge 
                            score={source.credibility_score} 
                            sourceName={source.name}
                            size="sm"
                            showLabel={false}
                          />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <a 
                            href={`https://${source.domain}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-blue-600"
                          >
                            {source.domain}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <span>•</span>
                          <Badge variant="outline">
                            {source.tier.charAt(0).toUpperCase() + source.tier.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Ownership</p>
                        <p className="text-sm font-medium">{source.ownership}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Political Leaning</p>
                        <BiasIndicator politicalLeaning={source.political_leaning} />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {source.credibility_score}
                        </div>
                        <p className="text-xs text-gray-600">Credibility</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {source.historical_accuracy}
                        </div>
                        <p className="text-xs text-gray-600">Accuracy</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-amber-600">
                          {source.bias_rating}
                        </div>
                        <p className="text-xs text-gray-600">Bias Rating</p>
                      </div>
                    </div>
                  </div>

                  {/* Fact Check Record */}
                  <div className="md:col-span-4">
                    <Card className="h-full">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <BarChart3 className="h-4 w-4" />
                          Fact-Check Record
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Total Checks</span>
                            <span className="font-bold">{source.fact_check_record.total}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm text-gray-600">Passed</span>
                            </div>
                            <span className="font-bold text-green-600">
                              {source.fact_check_record.passed}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1">
                              <XCircle className="h-4 w-4 text-red-600" />
                              <span className="text-sm text-gray-600">Failed</span>
                            </div>
                            <span className="font-bold text-red-600">
                              {source.fact_check_record.failed}
                            </span>
                          </div>
                          <div className="pt-2 border-t">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Pass Rate</span>
                              <span className="font-bold text-blue-600">
                                {Math.round((source.fact_check_record.passed / source.fact_check_record.total) * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex justify-end">
                  <Button variant="outline" asChild>
                    <Link href={`/search?sources=${source.id}`}>
                      View Articles from {source.name}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredSources.length === 0 && (
            <Card className="p-12">
              <div className="text-center">
                <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No sources found</h3>
                <p className="text-gray-600">
                  Try adjusting your search or filters
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

