import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Link } from '../../../ui/Link/Link';
import { Table } from '../../../ui/Table/Table';
import { CategoryImportDialog } from '../dialogs/CategoryImportDialog';
import type { Category } from '../types';
import { CategoryAttachments } from './CategoryAttachments';
import { CategoryComments } from './CategoryComments';
import { CategoryPreview } from './CategoryPreview';

type CategorySidebarProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategorySidebar({ item, onSelect, compact }: CategorySidebarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="category-sidebar">
      <CategoryPreview item={item} />
      <CategoryAttachments items={[item]} />
      <CategoryComments items={[item]} />
      {open && <CategoryImportDialog item={item} onClose={handleClose} />}
      <Table variant="ghost" />
      <Link size="small">Approve</Link>
      <Icon variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
