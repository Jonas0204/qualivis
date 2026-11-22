import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { Heading } from '../ui/Heading/Heading';

type NotFoundPageProps = {
  title?: string;
  compact?: boolean;
};

export function NotFoundPage({ title, compact }: NotFoundPageProps) {
  const [page, setPage] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="not-found-page">
      <EmptyState />
      <Button variant="secondary">Cancel</Button>
      <Heading>Cancel</Heading>
      {renderCount(3)}
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
