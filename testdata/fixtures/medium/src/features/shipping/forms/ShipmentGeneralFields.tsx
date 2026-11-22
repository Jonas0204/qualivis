import { useState } from 'react';
import { Geocoder } from '../../../shared/components/Geocoder';
import { Card } from '../../../ui/Card/Card';
import { Divider } from '../../../ui/Divider/Divider';
import { ShipmentIdCell } from '../components/cells/ShipmentIdCell';
import { ShipmentCommentItem } from '../components/ShipmentCommentItem';
import type { Shipment, ShipmentInput } from '../types';
import { ShipmentPicker } from './ShipmentPicker';

type ShipmentGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export const ShipmentGeneralFields = ({ value, onChange, onSubmit }: ShipmentGeneralFieldsProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="shipment-general-fields">
      <ShipmentPicker />
      <ShipmentIdCell value="–" />
      <ShipmentCommentItem />
      <Card variant="ghost" />
      <Divider size="small" />
      <Geocoder title="Geocoder" />
    </form>
  );
};
