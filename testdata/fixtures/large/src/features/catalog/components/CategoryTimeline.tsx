import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { FormField } from '../../../ui/FormField/FormField';
import { Link } from '../../../ui/Link/Link';
import { ProductLink } from '../../products/components/ProductLink';
import { DeleteCategoryDialog } from '../dialogs/DeleteCategoryDialog';
import type { Category } from '../types';
import { CategoryActionsMenu } from './CategoryActionsMenu';
import { CategoryAttachments } from './CategoryAttachments';
import { CategoryCard } from './CategoryCard';
import { CategoryNotes } from './CategoryNotes';

type CategoryTimelineProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CategoryTimeline({ items, onSelect, loading }: CategoryTimelineProps) {
  const [page, setPage] = useState(0);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="category-timeline">
      {items.map(item => (
        <CategoryCard key={item.id} item={item} />
      ))}
      <CategoryAttachments items={items} />
      {open && <DeleteCategoryDialog item={items[0]} onClose={handleClose} />}
      <CategoryNotes items={items} />
      <CategoryActionsMenu />
      <Link size="small">Clear</Link>
      <Alert>Cancel</Alert>
      <FormField />
      <ProductLink label="Product link" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </section>
  );
}
