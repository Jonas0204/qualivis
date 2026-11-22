import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { ShipmentDateCell } from '../components/cells/ShipmentDateCell';
import { ShipmentPriorityIcon } from '../components/ShipmentPriorityIcon';
import type { Shipment, ShipmentInput } from '../types';

type ShipmentGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export const ShipmentGeneralFields = ({ value, onChange, onSubmit }: ShipmentGeneralFieldsProps) => {
  return (
    <form className="shipment-general-fields">
      <ShipmentPriorityIcon label="Shipment priority icon" />
      <ShipmentDateCell value="–" />
      <TextInput size="small" />
      <Icon />
      <Text size="small">Print</Text>
    </form>
  );
};
