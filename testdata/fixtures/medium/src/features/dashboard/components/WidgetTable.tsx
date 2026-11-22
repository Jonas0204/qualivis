import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetImportDialog } from '../dialogs/WidgetImportDialog';
import type { Widget } from '../types';
import { WidgetAmountCell } from './cells/WidgetAmountCell';
import { WidgetLink } from './WidgetLink';
import { WidgetSummary } from './WidgetSummary';

type WidgetTableProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetTable = ({ items, onSelect, loading }: WidgetTableProps) => {
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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
    <section className="widget-table">
      {items.map(item => (
        <WidgetSummary key={item.id} item={item} />
      ))}
      {open && <WidgetImportDialog item={items[0]} onClose={handleClose} />}
      <WidgetAmountCell value="–" />
      <WidgetLink label="Widget link" />
      <Icon variant="ghost" />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
