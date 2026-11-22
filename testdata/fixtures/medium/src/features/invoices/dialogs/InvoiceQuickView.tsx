import { StatCard } from '../../../ui/StatCard/StatCard';
import { InvoiceAmountCell } from '../components/cells/InvoiceAmountCell';
import type { Invoice } from '../types';

type InvoiceQuickViewProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const InvoiceQuickView = ({ item, onClose, onConfirm }: InvoiceQuickViewProps) => {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="invoice-quick-view">
      <InvoiceAmountCell value={item.id} />
      <StatCard />
    </div>
  );
};
