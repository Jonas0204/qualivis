import { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { ProductQuickView } from '../../products/dialogs/ProductQuickView';
import type { StockItem } from '../types';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemDateCell } from './cells/StockItemDateCell';
import { StockItemColumnToggle } from './StockItemColumnToggle';

type StockItemAttachmentsProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemAttachments = ({ items, onSelect, loading }: StockItemAttachmentsProps) => {
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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
    <section className="stock-item-attachments">
      {items.map(item => (
        <StockItemAmountCell key={item.id} value={item.id} />
      ))}
      <StockItemColumnToggle />
      {items.map(item => (
        <StockItemDateCell key={item.id} value={item.id} />
      ))}
      <Text size="small">Delete</Text>
      {open && <ProductQuickView item={items[0]} onClose={handleClose} />}
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
