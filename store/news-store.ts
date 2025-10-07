import { create } from 'zustand';
import { Article, AnalyzedArticle, SearchFilters, SourceReliability } from '@/types';

interface NewsStore {
  // Search state
  searchQuery: string;
  searchResults: AnalyzedArticle[];
  isSearching: boolean;
  searchError: string | null;
  
  // Filters
  filters: SearchFilters;
  
  // Selected article
  selectedArticle: AnalyzedArticle | null;
  
  // Trending & featured
  trendingArticles: Article[];
  featuredArticles: Article[];
  
  // Source reliability
  sources: SourceReliability[];
  
  // User preferences
  preferredSources: string[];
  savedArticles: string[]; // Article IDs
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: AnalyzedArticle[]) => void;
  setIsSearching: (isSearching: boolean) => void;
  setSearchError: (error: string | null) => void;
  
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  
  setSelectedArticle: (article: AnalyzedArticle | null) => void;
  
  setTrendingArticles: (articles: Article[]) => void;
  setFeaturedArticles: (articles: Article[]) => void;
  
  addPreferredSource: (sourceId: string) => void;
  removePreferredSource: (sourceId: string) => void;
  
  saveArticle: (articleId: string) => void;
  unsaveArticle: (articleId: string) => void;
  isArticleSaved: (articleId: string) => boolean;
}

const initialFilters: SearchFilters = {
  dateRange: {
    from: null,
    to: null,
  },
  sources: [],
  credibilityTier: [],
  region: [],
  categories: [],
  politicalLeaning: [],
};

export const useNewsStore = create<NewsStore>((set, get) => ({
  // Initial state
  searchQuery: '',
  searchResults: [],
  isSearching: false,
  searchError: null,
  
  filters: initialFilters,
  
  selectedArticle: null,
  
  trendingArticles: [],
  featuredArticles: [],
  
  sources: [],
  
  preferredSources: [],
  savedArticles: [],
  
  // Actions
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setIsSearching: (isSearching) => set({ isSearching }),
  
  setSearchError: (error) => set({ searchError: error }),
  
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  
  resetFilters: () => set({ filters: initialFilters }),
  
  setSelectedArticle: (article) => set({ selectedArticle: article }),
  
  setTrendingArticles: (articles) => set({ trendingArticles: articles }),
  
  setFeaturedArticles: (articles) => set({ featuredArticles: articles }),
  
  addPreferredSource: (sourceId) =>
    set((state) => ({
      preferredSources: [...state.preferredSources, sourceId],
    })),
  
  removePreferredSource: (sourceId) =>
    set((state) => ({
      preferredSources: state.preferredSources.filter((id) => id !== sourceId),
    })),
  
  saveArticle: (articleId) =>
    set((state) => ({
      savedArticles: [...state.savedArticles, articleId],
    })),
  
  unsaveArticle: (articleId) =>
    set((state) => ({
      savedArticles: state.savedArticles.filter((id) => id !== articleId),
    })),
  
  isArticleSaved: (articleId) => {
    return get().savedArticles.includes(articleId);
  },
}));


