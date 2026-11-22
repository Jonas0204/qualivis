import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Pagination } from '../../../ui/Pagination/Pagination';

type CategoryTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CategoryTagChip = ({ label, size }: CategoryTagChipProps) => {
  const [page, setPage] = useState(0);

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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  return (
    <span className="category-tag-chip">
      <Icon />
      <Pagination />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};
