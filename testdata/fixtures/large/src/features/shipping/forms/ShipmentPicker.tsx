import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Shipment, ShipmentInput } from '../types';

type ShipmentPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export const ShipmentPicker = ({ value, onChange, onSubmit }: ShipmentPickerProps) => {
  return (
    <form className="shipment-picker">
      <Tabs size="small" />
    </form>
  );
};
