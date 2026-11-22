import { type FormEvent, useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { SubscriptionOwnerCell } from '../components/cells/SubscriptionOwnerCell';
import { SubscriptionSkeletonRow } from '../components/SubscriptionSkeletonRow';
import { SubscriptionStatusBadge } from '../components/SubscriptionStatusBadge';
import type { Subscription } from '../types';

type SubscriptionQuickViewProps = {
  item: Subscription;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function SubscriptionQuickView({ item, onClose, onConfirm }: SubscriptionQuickViewProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="subscription-quick-view">
      <SubscriptionOwnerCell value={item.id} />
      <SubscriptionStatusBadge label="Subscription status badge" />
      <SubscriptionSkeletonRow label="Subscription skeleton row" />
      <Inline size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
