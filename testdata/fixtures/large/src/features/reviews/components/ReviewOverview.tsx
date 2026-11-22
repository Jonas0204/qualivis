import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Text } from '../../../ui/Text/Text';
import type { Review } from '../types';
import { ReviewDateCell } from './cells/ReviewDateCell';
import { ReviewAvatar } from './ReviewAvatar';
import { ReviewHistory } from './ReviewHistory';

type ReviewOverviewProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ReviewOverview({ item, onSelect, compact }: ReviewOverviewProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <article className="review-overview">
      <ReviewHistory items={[item]} />
      <ReviewAvatar label="Review avatar" />
      <ReviewDateCell value={item.id} />
      <Skeleton variant="ghost" />
      <Text size="small">Apply</Text>
      <Button variant="secondary">Delete</Button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </article>
  );
}
