import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetSortSelect } from '../components/WidgetSortSelect';
import type { Widget } from '../types';

type WidgetQuickViewProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function WidgetQuickView({ item, onClose, onConfirm }: WidgetQuickViewProps) {
  const [open, setOpen] = useState(false);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="widget-quick-view">
      <WidgetSortSelect />
      <Icon />
      <Button variant="secondary">Archive</Button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
