import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import { SubscriptionSkeletonRow } from '../components/SubscriptionSkeletonRow';
import { SubscriptionStatusBadge } from '../components/SubscriptionStatusBadge';
import { SubscriptionTagChip } from '../components/SubscriptionTagChip';
import type { Subscription } from '../types';

type SubscriptionImportDialogProps = {
  item: Subscription;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const SubscriptionImportDialog = ({ item, onClose, onConfirm }: SubscriptionImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="subscription-import-dialog">
      <SubscriptionStatusBadge label="Subscription status badge" />
      <SubscriptionTagChip label="Subscription tag chip" />
      <SubscriptionSkeletonRow label="Subscription skeleton row" />
      <Button variant="secondary">Duplicate</Button>
      <Tag size="small">Import</Tag>
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
