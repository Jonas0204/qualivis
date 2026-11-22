import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { PromotionStatusBadge } from '../../promotions/components/PromotionStatusBadge';
import type { PriceList } from '../types';
import { PriceListAvatar } from './PriceListAvatar';
import { PriceListCard } from './PriceListCard';
import { PriceListEmptyState } from './PriceListEmptyState';
import { PriceListSummary } from './PriceListSummary';

type PriceListStatsProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PriceListStats({ item, onSelect, compact }: PriceListStatsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <article className="price-list-stats">
      <PriceListCard item={item} />
      <PriceListSummary item={item} />
      <PriceListEmptyState label="Price list empty state" />
      <PriceListAvatar label="Price list avatar" />
      <Text>Save</Text>
      <Button variant="secondary">Import</Button>
      <Tooltip variant="secondary">Assign</Tooltip>
      <PromotionStatusBadge label="Promotion status badge" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
