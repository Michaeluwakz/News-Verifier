"use client";

import { Shield, ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface TrustBadgeProps {
  score: number;
  sourceName?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function TrustBadge({ 
  score, 
  sourceName, 
  size = 'md',
  showLabel = true 
}: TrustBadgeProps) {
  const getIcon = () => {
    const iconSizes = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    };

    if (score >= 85) {
      return <ShieldCheck className={`${iconSizes[size]} text-green-600`} />;
    } else if (score >= 70) {
      return <Shield className={`${iconSizes[size]} text-blue-600`} />;
    } else if (score >= 50) {
      return <ShieldQuestion className={`${iconSizes[size]} text-amber-600`} />;
    } else {
      return <ShieldAlert className={`${iconSizes[size]} text-red-600`} />;
    }
  };

  const getTrustLevel = () => {
    if (score >= 85) return 'Highly Trusted';
    if (score >= 70) return 'Trusted';
    if (score >= 50) return 'Questionable';
    return 'Not Trusted';
  };

  const getColorClass = () => {
    if (score >= 85) return 'text-green-700 bg-green-50 border-green-200';
    if (score >= 70) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (score >= 50) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-red-700 bg-red-50 border-red-200';
  };

  const tooltipContent = (
    <div className="space-y-1">
      {sourceName && <p className="font-semibold">{sourceName}</p>}
      <p className="text-sm">Trust Score: {score}/100</p>
      <p className="text-xs text-gray-400">{getTrustLevel()}</p>
    </div>
  );

  if (!showLabel) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="inline-flex items-center cursor-help">
              {getIcon()}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {tooltipContent}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div 
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${getColorClass()} cursor-help`}
          >
            {getIcon()}
            <span className="text-sm font-medium">{getTrustLevel()}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          {tooltipContent}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}


