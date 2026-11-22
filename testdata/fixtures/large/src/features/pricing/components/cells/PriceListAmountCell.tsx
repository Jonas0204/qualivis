import { useState } from 'react';
import { Skeleton } from '../../../../ui/Skeleton/Skeleton';

type PriceListAmountCellProps = {
  value: string;
};

export function PriceListAmountCell({ value }: PriceListAmountCellProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="price-list-amount-cell">
      <Skeleton variant="ghost" />
    </span>
  );
}
