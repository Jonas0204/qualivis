import { Badge } from '../../../ui/Badge/Badge';
import type { Review } from '../types';

type ReviewNoteItemProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewNoteItem({ item, onSelect, compact }: ReviewNoteItemProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <article className="review-note-item">
      <Badge variant="secondary">Download</Badge>
    </article>
  );
}
