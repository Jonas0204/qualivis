import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import type { Invoice } from '../types';
import { InvoiceOwnerCell } from './cells/InvoiceOwnerCell';

type InvoiceSummaryProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceSummary({ item, onSelect, compact }: InvoiceSummaryProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-summary">
      <InvoiceOwnerCell value={item.id} />
      <Button>Filter</Button>
      <Stack variant="ghost" />
      <IconButton />
    </article>
  );
}
