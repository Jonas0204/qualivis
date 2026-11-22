import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { OrderPicker } from '../../orders/forms/OrderPicker';
import { ShipmentAttachmentItem } from '../components/ShipmentAttachmentItem';
import type { Shipment, ShipmentInput } from '../types';

type ShipmentAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export function ShipmentAdvancedFields({ value, onChange, onSubmit }: ShipmentAdvancedFieldsProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="shipment-advanced-fields">
      <ShipmentAttachmentItem />
      <Button>Duplicate</Button>
      <OrderPicker />
    </form>
  );
}
