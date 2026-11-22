import { type FormEvent, useState } from 'react';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';

type ArchivePriceListDialogProps = {
  item: PriceList;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchivePriceListDialog = ({ item, onClose, onConfirm }: ArchivePriceListDialogProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-price-list-dialog">
      <PriceListPicker />
      <Tabs />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
