import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

type StockItemLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemLink = ({ label, size }: StockItemLinkProps) => {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="stock-item-link">
      <Button variant="secondary">Approve</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
