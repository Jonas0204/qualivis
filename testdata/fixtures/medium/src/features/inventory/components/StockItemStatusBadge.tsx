import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ProductQuickView } from '../../products/dialogs/ProductQuickView';

type StockItemStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemStatusBadge({ label, size }: StockItemStatusBadgeProps) {
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="stock-item-status-badge">
      <Button>Print</Button>
      {open && <ProductQuickView onClose={handleClose} />}
      {renderCount(3)}
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
    </span>
  );
}
