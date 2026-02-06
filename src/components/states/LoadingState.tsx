interface LoadingStateProps {
  type?: 'spinner' | 'skeleton' | 'dots';
  message?: string;
}

/**
 * Generic loading state with three visual variants.
 * All use brand accent colors and respect dark mode.
 */
export function LoadingState({ type = 'skeleton', message }: LoadingStateProps) {
  if (type === 'spinner') {
    return (
      <div className="flex flex-col items-center justify-center py-16" role="status" aria-label="Loading">
        <div className="w-10 h-10 border-4 border-accent-primary border-t-transparent rounded-full animate-spin" />
        {message && <p className="mt-4 text-sm text-text-muted">{message}</p>}
      </div>
    );
  }

  if (type === 'dots') {
    return (
      <div className="flex items-center justify-center py-16" role="status" aria-label="Loading">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 bg-accent-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-2.5 h-2.5 bg-accent-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-2.5 h-2.5 bg-accent-primary rounded-full animate-bounce" />
        </div>
        {message && <p className="ml-4 text-sm text-text-muted">{message}</p>}
      </div>
    );
  }

  // skeleton (default)
  return (
    <div className="space-y-4 animate-pulse py-8" role="status" aria-label="Loading content">
      <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
