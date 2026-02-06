'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { Search, X, ArrowRight, FileText, Briefcase, Layers, BookOpen, Globe } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  Service: <Layers className="w-4 h-4" />,
  'Case Study': <Briefcase className="w-4 h-4" />,
  Blog: <BookOpen className="w-4 h-4" />,
  Career: <FileText className="w-4 h-4" />,
  Page: <Globe className="w-4 h-4" />,
};

const categoryColors: Record<string, string> = {
  Service: 'bg-blue-50 text-blue-600',
  'Case Study': 'bg-amber-50 text-amber-600',
  Blog: 'bg-green-50 text-green-600',
  Career: 'bg-purple-50 text-purple-600',
  Page: 'bg-gray-50 text-gray-600',
};

export function GlobalSearch() {
  const {
    isOpen,
    query,
    results,
    selectedIndex,
    setQuery,
    handleKeyDown,
    selectResult,
    close,
  } = useGlobalSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="fixed left-1/2 top-[15vh] -translate-x-1/2 z-50 w-full max-w-xl px-4"
          >
            <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
              {/* Input */}
              <div className="flex items-center gap-3 px-4 h-14 border-b border-gray-100">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search pages, services, articles..."
                  className="flex-1 text-base outline-none placeholder:text-gray-400 bg-transparent"
                  aria-label="Search"
                  role="combobox"
                  aria-expanded={results.length > 0}
                />
                <button
                  onClick={close}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Results */}
              {results.length > 0 && (
                <ul className="max-h-80 overflow-y-auto py-2" role="listbox">
                  {results.map((result, i) => (
                    <li
                      key={result.id}
                      role="option"
                      aria-selected={i === selectedIndex}
                      onClick={() => selectResult(result)}
                      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                        i === selectedIndex ? 'bg-gray-50' : 'hover:bg-gray-50'
                      }`}
                    >
                      <span
                        className={`flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 ${
                          categoryColors[result.category] || 'bg-gray-50 text-gray-600'
                        }`}
                      >
                        {categoryIcons[result.category]}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm truncate">
                          {result.title}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {result.description}
                        </div>
                      </div>
                      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider flex-shrink-0">
                        {result.category}
                      </span>
                      {i === selectedIndex && (
                        <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Empty state */}
              {query.length >= 2 && results.length === 0 && (
                <div className="py-12 text-center text-gray-500">
                  <Search className="w-8 h-8 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No results found for &ldquo;{query}&rdquo;</p>
                </div>
              )}

              {/* Footer */}
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                <span>Type to search</span>
                <div className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono">↑↓</kbd>
                  <span>Navigate</span>
                  <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono">↵</kbd>
                  <span>Open</span>
                  <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono">Esc</kbd>
                  <span>Close</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
