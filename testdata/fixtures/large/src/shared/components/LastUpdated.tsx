import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { Inline } from '../../ui/Inline/Inline';

type LastUpdatedProps = {
  title?: string;
  compact?: boolean;
};

export const LastUpdated = memo(function LastUpdated({ title, compact }: LastUpdatedProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="last-updated">
      <Card size="small" />
      <Inline variant="ghost" />
      <Button size="small">Details</Button>
    </div>
  );
});
