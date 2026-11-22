import { useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Inline } from '../../../ui/Inline/Inline';
import { Text } from '../../../ui/Text/Text';
import { InvoiceImportDialog } from '../dialogs/InvoiceImportDialog';
import type { Invoice } from '../types';
import { InvoiceChartPanel } from './InvoiceChartPanel';

type InvoiceStatsProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceStats({ item, onSelect, compact }: InvoiceStatsProps) {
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

  return (
    <article className="invoice-stats">
      <InvoiceChartPanel item={item} />
      {open && <InvoiceImportDialog item={item} onClose={handleClose} />}
      <Inline />
      <Text variant="secondary">Details</Text>
      <PriorityBadge title="Priority badge" />
      <LastUpdated title="Last updated" />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
