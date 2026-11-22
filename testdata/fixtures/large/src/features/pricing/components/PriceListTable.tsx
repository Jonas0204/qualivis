import { useState } from 'react';
import { JsonViewer } from '../../../shared/components/JsonViewer';
import { Button } from '../../../ui/Button/Button';
import type { PriceList } from '../types';
import { PriceListCard } from './PriceListCard';
import { PriceListComments } from './PriceListComments';
import { PriceListSummary } from './PriceListSummary';
import { PriceListTags } from './PriceListTags';

type PriceListTableProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PriceListTable = ({ items, onSelect, loading }: PriceListTableProps) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="price-list-table">
      <PriceListComments items={items} />
      <PriceListSummary item={items[0]} />
      <PriceListTags items={items} />
      {items.map(item => (
        <PriceListCard key={item.id} item={item} />
      ))}
      <Button variant="secondary">Cancel</Button>
      <JsonViewer />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </section>
  );
};
