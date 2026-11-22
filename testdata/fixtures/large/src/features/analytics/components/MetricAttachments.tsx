import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Inline } from '../../../ui/Inline/Inline';
import type { Metric } from '../types';
import { MetricActionsMenu } from './MetricActionsMenu';
import { MetricCommentItem } from './MetricCommentItem';
import { MetricTagChip } from './MetricTagChip';

type MetricAttachmentsProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MetricAttachments = ({ items, onSelect, loading }: MetricAttachmentsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="metric-attachments">
      {items.map(item => (
        <MetricCommentItem key={item.id} item={item} />
      ))}
      <MetricTagChip label="Metric tag chip" />
      <MetricActionsMenu />
      <IconButton />
      <Button variant="secondary">Delete</Button>
      <Inline size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
    </section>
  );
};
