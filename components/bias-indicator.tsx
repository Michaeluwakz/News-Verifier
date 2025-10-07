"use client";

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Minus } from 'lucide-react';
import { BiasIndicator as BiasIndicatorType } from '@/types';

interface BiasIndicatorProps {
  politicalLeaning?: 'left' | 'center-left' | 'center' | 'center-right' | 'right' | 'unknown';
  biasIndicators?: BiasIndicatorType[];
  showDetails?: boolean;
}

export function BiasIndicator({ 
  politicalLeaning = 'unknown',
  biasIndicators = [],
  showDetails = false 
}: BiasIndicatorProps) {
  const getLeaningPosition = () => {
    switch (politicalLeaning) {
      case 'left': return 0;
      case 'center-left': return 25;
      case 'center': return 50;
      case 'center-right': return 75;
      case 'right': return 100;
      default: return 50;
    }
  };

  const getLeaningColor = () => {
    switch (politicalLeaning) {
      case 'left': return 'text-blue-600';
      case 'center-left': return 'text-blue-500';
      case 'center': return 'text-gray-600';
      case 'center-right': return 'text-red-500';
      case 'right': return 'text-red-600';
      default: return 'text-gray-400';
    }
  };

  const getLeaningLabel = () => {
    switch (politicalLeaning) {
      case 'left': return 'Left';
      case 'center-left': return 'Center-Left';
      case 'center': return 'Center';
      case 'center-right': return 'Center-Right';
      case 'right': return 'Right';
      default: return 'Unknown';
    }
  };

  const getLeaningIcon = () => {
    switch (politicalLeaning) {
      case 'left': return <ArrowLeft className="h-4 w-4" />;
      case 'center': return <Minus className="h-4 w-4" />;
      case 'right': return <ArrowRight className="h-4 w-4" />;
      default: return <Minus className="h-4 w-4" />;
    }
  };

  const position = getLeaningPosition();

  if (!showDetails) {
    return (
      <div className={`inline-flex items-center gap-2 ${getLeaningColor()}`}>
        {getLeaningIcon()}
        <span className="text-sm font-medium">{getLeaningLabel()}</span>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Bias Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Political Leaning</span>
            <Badge className={getLeaningColor()} variant="outline">
              {getLeaningLabel()}
            </Badge>
          </div>
          
          <div className="relative h-8 bg-gradient-to-r from-blue-500 via-gray-300 to-red-500 rounded-full">
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-800 rounded-full shadow-lg"
              style={{ left: `calc(${position}% - 8px)` }}
            />
          </div>
          
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Left</span>
            <span>Center</span>
            <span>Right</span>
          </div>
        </div>

        {biasIndicators.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Detected Bias</h4>
            <div className="space-y-2">
              {biasIndicators.map((indicator, index) => (
                <div 
                  key={index} 
                  className="p-2 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge 
                          variant={
                            indicator.severity === 'high' ? 'destructive' :
                            indicator.severity === 'medium' ? 'default' :
                            'secondary'
                          }
                          className="text-xs"
                        >
                          {indicator.type}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {indicator.severity} severity
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{indicator.description}</p>
                      {indicator.location && (
                        <p className="text-xs text-gray-500 mt-1">
                          Location: {indicator.location}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {biasIndicators.length === 0 && (
          <p className="text-sm text-gray-500 italic">
            No significant bias indicators detected
          </p>
        )}
      </CardContent>
    </Card>
  );
}


