import { memo, useEffect, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';

type StockItemPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemPriorityIcon = memo(function StockItemPriorityIcon({ label, size }: StockItemPriorityIconProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="stock-item-priority-icon">
      <Stack size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
});
