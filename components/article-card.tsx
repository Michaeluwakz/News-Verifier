"use client";

import { AnalyzedArticle } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CredibilityMeter } from './credibility-meter';
import { TrustBadge } from './trust-badge';
import { ExternalLink, Calendar, User, Bookmark } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';

interface ArticleCardProps {
  article: AnalyzedArticle;
  onSave?: () => void;
  isSaved?: boolean;
  showFullCredibility?: boolean;
}

export function ArticleCard({ 
  article, 
  onSave, 
  isSaved = false,
  showFullCredibility = false 
}: ArticleCardProps) {
  const publishedDate = new Date(article.publishedAt);
  const timeAgo = formatDistanceToNow(publishedDate, { addSuffix: true });

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        {article.urlToImage && (
          <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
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
      </CardHeader>
      
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg line-clamp-2 flex-1">
            {article.title}
          </h3>
          {onSave && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onSave}
              className={isSaved ? 'text-blue-600' : ''}
            >
              <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
          )}
        </div>

        <p className="text-sm text-gray-600 line-clamp-3">
          {article.description}
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="font-medium">{article.source.name}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{timeAgo}</span>
          </div>
        </div>

        {article.author && (
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <User className="h-3 w-3" />
            <span>{article.author}</span>
          </div>
        )}

        <div className="pt-2">
          {showFullCredibility ? (
            <CredibilityMeter score={article.credibility} showDetails />
          ) : (
            <div className="flex items-center justify-between">
              <CredibilityMeter score={article.credibility} size="sm" />
              <TrustBadge 
                score={article.credibility.factors.source_reliability} 
                sourceName={article.source.name}
                size="sm"
                showLabel={false}
              />
            </div>
          )}
        </div>

        {article.credibility.flags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {article.credibility.flags.slice(0, 3).map((flag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {flag.replace(/-/g, ' ')}
              </Badge>
            ))}
            {article.credibility.flags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{article.credibility.flags.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild className="flex-1">
          <Link href={`/article/${encodeURIComponent(article.url)}`}>
            View Analysis
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            <ExternalLink className="h-4 w-4" />
            Original
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}


