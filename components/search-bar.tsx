"use client";

import { useState, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  showFilters?: boolean;
  onFiltersClick?: () => void;
  defaultValue?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SearchBar({ 
  onSearch,
  placeholder = "Search for news articles...",
  showFilters = false,
  onFiltersClick,
  defaultValue = '',
  size = 'md'
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();

  const handleSearch = useCallback(() => {
    if (query.trim()) {
      if (onSearch) {
        onSearch(query);
      } else {
        router.push(`/search?q=${encodeURIComponent(query)}`);
      }
    }
  }, [query, onSearch, router]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleClear = () => {
    setQuery('');
  };

  const sizeClasses = {
    sm: 'h-9',
    md: 'h-11',
    lg: 'h-14 text-lg',
  };

  return (
    <div className="flex gap-2 w-full">
      <div className={`relative flex-1 ${sizeClasses[size]}`}>
        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 ${size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'}`} />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`pl-10 pr-10 ${sizeClasses[size]}`}
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      
      <Button 
        onClick={handleSearch}
        size={size === 'lg' ? 'lg' : 'default'}
        className="px-6"
      >
        Search
      </Button>

      {showFilters && (
        <Button 
          variant="outline" 
          onClick={onFiltersClick}
          size={size === 'lg' ? 'lg' : 'default'}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      )}
    </div>
  );
}

