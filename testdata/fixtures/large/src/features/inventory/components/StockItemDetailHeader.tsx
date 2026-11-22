import { type FormEvent, useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { Button } from '../../../ui/Button/Button';
import { StockItemExportDialog } from '../dialogs/StockItemExportDialog';
import type { StockItem } from '../types';
import { StockItemLink } from './StockItemLink';
import { StockItemRow } from './StockItemRow';

type StockItemDetailHeaderProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemDetailHeader({ item, onSelect, compact }: StockItemDetailHeaderProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="stock-item-detail-header">
      <StockItemRow item={item} />
      {open && <StockItemExportDialog item={item} onClose={handleClose} />}
      <StockItemLink label="Stock item link" />
      <Button size="small">Reject</Button>
      <EmptySearch />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
