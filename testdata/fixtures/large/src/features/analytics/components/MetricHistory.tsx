import { useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { MetricSearchInput } from '../forms/MetricSearchInput';
import type { Metric } from '../types';
import { MetricCommentItem } from './MetricCommentItem';

type MetricHistoryProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MetricHistory = ({ items, onSelect, loading }: MetricHistoryProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="metric-history">
      {items.map(item => (
        <MetricCommentItem key={item.id} item={item} />
      ))}
      <MetricSearchInput />
      <Skeleton variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </section>
  );
};
