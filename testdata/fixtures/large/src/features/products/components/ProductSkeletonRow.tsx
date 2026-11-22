import { type FormEvent, memo, useState } from 'react';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { ProductAmountCell } from './cells/ProductAmountCell';

type ProductSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductSkeletonRow = memo(function ProductSkeletonRow({ label, size }: ProductSkeletonRowProps) {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="product-skeleton-row">
      <ProductAmountCell value="–" />
      <Tabs size="small" />
    </span>
  );
});
