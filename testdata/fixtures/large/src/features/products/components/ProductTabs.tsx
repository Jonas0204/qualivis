import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Switch } from '../../../ui/Switch/Switch';
import { ReviewLink } from '../../reviews/components/ReviewLink';
import { ProductExportDialog } from '../dialogs/ProductExportDialog';
import { ProductComments } from './ProductComments';
import { ProductTagChip } from './ProductTagChip';

type ProductTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ProductTabs({ onAction, disabled }: ProductTabsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="product-tabs">
      {open && <ProductExportDialog onClose={handleClose} />}
      <ProductComments items={[]} />
      <ProductTagChip label="Product tag chip" />
      <Card size="small" />
      <Switch variant="ghost" />
      <Button variant="secondary">Print</Button>
      <ReviewLink label="Review link" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
