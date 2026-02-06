'use client';

import { Search } from 'lucide-react';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';

export function SearchTrigger() {
  const { open } = useGlobalSearch();

  return (
    <button
      onClick={open}
      aria-label="Open site search"
      className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-300 hover:text-white border border-white/20 rounded-lg hover:border-white/40 transition-colors"
    >
      <Search className="w-3.5 h-3.5" />
      <span className="hidden sm:inline text-xs">Search</span>
      <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-white/10 border border-white/20 rounded font-mono">
        ⌘K
      </kbd>
    </button>
  );
}
