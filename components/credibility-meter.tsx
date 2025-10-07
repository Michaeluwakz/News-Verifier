"use client";

import { CredibilityScore } from '@/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface CredibilityMeterProps {
  score: CredibilityScore;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function CredibilityMeter({ 
  score, 
  showDetails = false, 
  size = 'md' 
}: CredibilityMeterProps) {
  const getColorClass = (value: number) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getVerdictIcon = () => {
    switch (score.verdict) {
      case 'Highly Credible':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Credible':
        return <CheckCircle className="h-5 w-5 text-blue-600" />;
      case 'Questionable':
        return <AlertTriangle className="h-5 w-5 text-amber-600" />;
      case 'Not Credible':
        return <XCircle className="h-5 w-5 text-red-600" />;
    }
  };

  const getVerdictColor = () => {
    switch (score.verdict) {
      case 'Highly Credible':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Credible':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Questionable':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Not Credible':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  if (!showDetails) {
    return (
      <div className={`flex items-center gap-2 ${sizeClasses[size]}`}>
        {getVerdictIcon()}
        <span className={`font-semibold ${getColorClass(score.overall)}`}>
          {score.overall}/100
        </span>
        <Badge variant="outline" className={getVerdictColor()}>
          {score.verdict}
        </Badge>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Credibility Score</span>
          <div className="flex items-center gap-2">
            {getVerdictIcon()}
            <span className={`text-2xl font-bold ${getColorClass(score.overall)}`}>
              {score.overall}/100
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Badge className={getVerdictColor()} variant="outline">
          {score.verdict}
        </Badge>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Score Breakdown</h4>
          
          {Object.entries(score.factors).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="capitalize">
                  {key.replace(/_/g, ' ')}
                </span>
                <span className={`font-medium ${getColorClass(value)}`}>
                  {value}/100
                </span>
              </div>
              <Progress 
                value={value} 
                className="h-2"
              />
            </div>
          ))}
        </div>

        {score.flags.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm flex items-center gap-1">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              Credibility Flags
            </h4>
            <div className="flex flex-wrap gap-2">
              {score.flags.map((flag, index) => (
                <Badge key={index} variant="destructive" className="text-xs">
                  {flag.replace(/-/g, ' ')}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

