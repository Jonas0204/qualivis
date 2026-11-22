import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { Badge } from '../../../ui/Badge/Badge';
import { Link } from '../../../ui/Link/Link';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';
import { PriceListAmountCell } from './cells/PriceListAmountCell';

type PriceListSummaryProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PriceListSummary({ item, onSelect, compact }: PriceListSummaryProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <article className="price-list-summary">
      <PriceListPicker />
      <PriceListAmountCell value={item.id} />
      <Badge variant="secondary">Details</Badge>
      <Link>Edit</Link>
      <TourStep title="Tour step" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
}
