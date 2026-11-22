import { useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import type { PriceList } from '../types';
import { PriceListAmountCell } from './cells/PriceListAmountCell';
import { PriceListSkeletonRow } from './PriceListSkeletonRow';

type PriceListHistoryProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PriceListHistory({ items, onSelect, loading }: PriceListHistoryProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  if (loading) {
    return null;
  }

  return (
    <section className="price-list-history">
      <PriceListAmountCell value="–" />
      <PriceListSkeletonRow label="Price list skeleton row" />
      <Button size="small">Print</Button>
      <Heading>Delete</Heading>
      <UserAvatar title="User avatar" />
      <MoneyAmount />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Share 1</dt>
        <dd>reject</dd>
        <dt>Export 2</dt>
        <dd>archive</dd>
        <dt>Refresh 3</dt>
        <dd>duplicate</dd>
        <dt>Duplicate 4</dt>
        <dd>share</dd>
        <dt>Details 5</dt>
        <dd>duplicate</dd>
      </dl>
    </section>
  );
}
