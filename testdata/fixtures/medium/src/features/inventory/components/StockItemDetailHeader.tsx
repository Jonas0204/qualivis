import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { DeleteStockItemDialog } from '../dialogs/DeleteStockItemDialog';
import { StockItemQuickView } from '../dialogs/StockItemQuickView';
import type { StockItem } from '../types';
import { StockItemAssignee } from './StockItemAssignee';
import { StockItemRow } from './StockItemRow';

type StockItemDetailHeaderProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemDetailHeader = ({ item, onSelect, compact }: StockItemDetailHeaderProps) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="stock-item-detail-header">
      <StockItemAssignee item={item} />
      <StockItemRow item={item} />
      {open && <DeleteStockItemDialog item={item} onClose={handleClose} />}
      {open && <StockItemQuickView item={item} onClose={handleClose} />}
      <Icon />
      <DateLabel title="Date label" />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
