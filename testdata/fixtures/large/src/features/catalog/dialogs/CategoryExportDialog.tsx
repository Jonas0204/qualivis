import { useState } from 'react';
import { FilterBar } from '../../../shared/components/FilterBar';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { CategoryTooltip } from '../components/CategoryTooltip';
import { CategoryPicker } from '../forms/CategoryPicker';
import type { Category } from '../types';

type CategoryExportDialogProps = {
  item: Category;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CategoryExportDialog = ({ item, onClose, onConfirm }: CategoryExportDialogProps) => {
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div role="dialog" className="category-export-dialog">
      <CategoryPicker />
      <CategoryTooltip label="Category tooltip" />
      <StatCard variant="ghost" />
      <MoneyAmount />
      <FilterBar title="Filter bar" />
      {renderCount(3)}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
