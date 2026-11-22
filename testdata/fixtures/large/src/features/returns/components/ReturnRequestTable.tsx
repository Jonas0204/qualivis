import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { ReturnRequestImportDialog } from '../dialogs/ReturnRequestImportDialog';
import type { ReturnRequest } from '../types';
import { ReturnRequestChartPanel } from './ReturnRequestChartPanel';
import { ReturnRequestMetaList } from './ReturnRequestMetaList';

type ReturnRequestTableProps = {
  items: ReturnRequest[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ReturnRequestTable = ({ items, onSelect, loading }: ReturnRequestTableProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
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
    <section className="return-request-table">
      {open && <ReturnRequestImportDialog item={items[0]} onClose={handleClose} />}
      <ReturnRequestChartPanel item={items[0]} />
      {items.map(item => (
        <ReturnRequestMetaList key={item.id} item={item} />
      ))}
      <Badge>Clear</Badge>
      <Tabs />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
