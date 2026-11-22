import { memo, useState } from 'react';
import { Skeleton } from '../../../../ui/Skeleton/Skeleton';
import { OrderPicker } from '../../forms/OrderPicker';

type OrderAmountCellProps = {
  value: string;
};

export const OrderAmountCell = memo(function OrderAmountCell({ value }: OrderAmountCellProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="order-amount-cell">
      <OrderPicker />
      <Skeleton size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>apply</dd>
        <dt>Assign 2</dt>
        <dd>apply</dd>
        <dt>Refresh 3</dt>
        <dd>assign</dd>
        <dt>Details 4</dt>
        <dd>cancel</dd>
        <dt>Details 5</dt>
        <dd>reject</dd>
        <dt>Archive 6</dt>
        <dd>share</dd>
        <dt>Export 7</dt>
        <dd>assign</dd>
        <dt>Archive 8</dt>
        <dd>save</dd>
      </dl>
    </span>
  );
});
