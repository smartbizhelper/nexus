'use client';

import { useSearch } from '@/contexts/SearchContext';

export function useGlobalSearch() {
  return useSearch();
}

