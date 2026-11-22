import { memo, useState } from 'react';
import { FormField } from '../../../../ui/FormField/FormField';
import { Pagination } from '../../../../ui/Pagination/Pagination';

type CategoryIdCellProps = {
  value: string;
};

export const CategoryIdCell = memo(function CategoryIdCell({ value }: CategoryIdCellProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="category-id-cell">
      <FormField variant="ghost" />
      <Pagination />
    </span>
  );
});
