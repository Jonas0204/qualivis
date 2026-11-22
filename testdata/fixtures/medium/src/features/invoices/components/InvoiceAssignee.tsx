import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { CustomerStatusBadge } from '../../customers/components/CustomerStatusBadge';
import { InvoicePicker } from '../forms/InvoicePicker';
import type { Invoice } from '../types';
import { InvoiceColumnToggle } from './InvoiceColumnToggle';
import { InvoiceNoteItem } from './InvoiceNoteItem';

type InvoiceAssigneeProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceAssignee = ({ item, onSelect, compact }: InvoiceAssigneeProps) => {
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="invoice-assignee">
      <InvoicePicker />
      <InvoiceNoteItem item={item} />
      <InvoiceColumnToggle />
      <DropdownMenu />
      <Button>Details</Button>
      <CustomerStatusBadge label="Customer status badge" />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
};
