import { memo, useEffect, useState } from 'react';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Card } from '../../../ui/Card/Card';
import type { Warehouse } from '../types';
import { WarehouseAttachmentItem } from './WarehouseAttachmentItem';

type WarehouseNoteItemProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseNoteItem = memo(function WarehouseNoteItem({ item, onSelect, compact }: WarehouseNoteItemProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="warehouse-note-item">
      <WarehouseAttachmentItem item={item} />
      <Card />
      <LoadingOverlay />
      <CodeBlock />
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
});
