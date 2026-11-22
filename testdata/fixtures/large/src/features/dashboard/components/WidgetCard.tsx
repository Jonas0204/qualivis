import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { OrderPreview } from '../../orders/components/OrderPreview';
import type { Widget } from '../types';
import { WidgetColumnToggle } from './WidgetColumnToggle';

type WidgetCardProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetCard({ item, onSelect, compact }: WidgetCardProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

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

  return (
    <article className="widget-card">
      <WidgetColumnToggle />
      <Button>Cancel</Button>
      <OrderPreview item={item} />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
}
