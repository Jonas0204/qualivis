import { useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { WarehouseQuickView } from '../../warehouses/dialogs/WarehouseQuickView';
import { StockItemAmountCell } from '../components/cells/StockItemAmountCell';
import { StockItemAvatar } from '../components/StockItemAvatar';
import type { StockItem } from '../types';

type StockItemQuickViewProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function StockItemQuickView({ item, onClose, onConfirm }: StockItemQuickViewProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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
    <div role="dialog" className="stock-item-quick-view">
      <StockItemAvatar label="Stock item avatar" />
      <StockItemAmountCell value={item.id} />
      <TableRow variant="ghost" />
      <Spinner />
      <Button size="small">Refresh</Button>
      <PhoneNumber title="Phone number" />
      <UserName title="User name" />
      {open && <WarehouseQuickView item={item} onClose={handleClose} />}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
