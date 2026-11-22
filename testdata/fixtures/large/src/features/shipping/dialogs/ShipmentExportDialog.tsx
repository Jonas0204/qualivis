import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { FormField } from '../../../ui/FormField/FormField';
import { OrderCard } from '../../orders/components/OrderCard';
import { ShipmentAmountCell } from '../components/cells/ShipmentAmountCell';
import type { Shipment } from '../types';

type ShipmentExportDialogProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ShipmentExportDialog = ({ item, onClose, onConfirm }: ShipmentExportDialogProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="shipment-export-dialog">
      <ShipmentAmountCell value={item.id} />
      <Button variant="secondary">Import</Button>
      <Card variant="ghost" />
      <FormField size="small" />
      <TeamPicker title="Team picker" />
      <PriorityBadge />
      <OrderCard item={item} />
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
