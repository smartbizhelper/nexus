'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { searchContent, SearchResult } from '@/lib/search';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchContextType {
  isOpen: boolean;
  query: string;
  results: SearchResult[];
  selectedIndex: number;
  open: () => void;
  close: () => void;
  setQuery: (query: string) => void;
  selectResult: (result: SearchResult) => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Handle global keyboard shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Toggle with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      // Close with Escape
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Handle search logic
  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      setResults(searchContent(debouncedQuery));
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  // Reset state when closed
  useEffect(() => {
    if (!isOpen) {
      // Small delay to allow animation to finish before clearing
      const timer = setTimeout(() => {
        setQuery('');
        setResults([]);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const selectResult = useCallback(
    (result: SearchResult) => {
      router.push(result.url);
      setIsOpen(false);
    },
    [router]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (results.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : results.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (results[selectedIndex]) {
          selectResult(results[selectedIndex]);
        }
      }
    },
    [results, selectedIndex, selectResult]
  );

  const value = {
    isOpen,
    query,
    results,
    selectedIndex,
    open,
    close,
    setQuery,
    selectResult,
    handleKeyDown,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
