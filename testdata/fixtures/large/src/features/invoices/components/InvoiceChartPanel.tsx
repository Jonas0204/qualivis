import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import type { Invoice } from '../types';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';
import { InvoiceStatusBadge } from './InvoiceStatusBadge';

type InvoiceChartPanelProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceChartPanel({ item, onSelect, compact }: InvoiceChartPanelProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="invoice-chart-panel">
      <InvoiceStatusBadge label="Invoice status badge" />
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Button size="small">Archive</Button>
      <Icon variant="ghost" />
      <DropdownMenu size="small" />
    </article>
  );
}
