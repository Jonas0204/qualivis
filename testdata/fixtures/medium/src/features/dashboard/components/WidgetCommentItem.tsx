import { useEffect, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Widget } from '../types';

type WidgetCommentItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetCommentItem = ({ item, onSelect, compact }: WidgetCommentItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-comment-item">
      <Icon />
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
