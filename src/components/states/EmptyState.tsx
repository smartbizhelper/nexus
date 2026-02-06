import { FileQuestion } from 'lucide-react';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Illustrated empty state with optional CTA.
 */
export function EmptyState({
  title = 'No results found',
  message = "We couldn't find what you're looking for.",
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
        <FileQuestion className="w-8 h-8 text-text-muted" />
      </div>
      <h3 className="text-lg font-semibold text-primary-dark dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-text-muted mb-6 max-w-sm">{message}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">{actionLabel}</Button>
      )}
    </div>
  );
}
