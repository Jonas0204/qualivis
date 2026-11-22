import { useState } from 'react';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { Link } from '../../../ui/Link/Link';
import { Select } from '../../../ui/Select/Select';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { CategoryExportDialog } from '../dialogs/CategoryExportDialog';
import { CategoryAdvancedFields } from '../forms/CategoryAdvancedFields';
import type { Category, CategoryInput } from '../types';
import { CategorySortSelect } from './CategorySortSelect';

type CategoryFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export function CategoryFilters({ value, onChange, onSubmit }: CategoryFiltersProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="category-filters">
      {open && <CategoryExportDialog onClose={handleClose} />}
      <CategoryAdvancedFields />
      <CategorySortSelect />
      <Tooltip size="small">Archive</Tooltip>
      <Select />
      <Link>Details</Link>
      <ActivityItem title="Activity item" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
}
