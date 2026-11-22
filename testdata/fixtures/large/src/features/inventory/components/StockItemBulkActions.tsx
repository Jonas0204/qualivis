import { useState } from 'react';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { DeleteStockItemDialog } from '../dialogs/DeleteStockItemDialog';
import { StockItemImportDialog } from '../dialogs/StockItemImportDialog';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemPreview } from './StockItemPreview';
import { StockItemStatusBadge } from './StockItemStatusBadge';
import { StockItemSummary } from './StockItemSummary';

type StockItemBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function StockItemBulkActions({ onAction, disabled }: StockItemBulkActionsProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleClose = () => {
    setOpen(false);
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="stock-item-bulk-actions">
      <StockItemPreview />
      {open && <StockItemImportDialog onClose={handleClose} />}
      {open && <DeleteStockItemDialog onClose={handleClose} />}
      <StockItemSummary />
      <StockItemStatusBadge label="Stock item status badge" />
      <StockItemColumnToggle />
      <Button variant="secondary">Reject</Button>
      <Checkbox variant="ghost" />
      <InfiniteList items={[]} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
