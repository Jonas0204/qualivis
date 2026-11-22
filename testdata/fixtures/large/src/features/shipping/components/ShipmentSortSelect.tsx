import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Shipment, ShipmentInput } from '../types';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export const ShipmentSortSelect = ({ value, onChange, onSubmit }: ShipmentSortSelectProps) => {
  return (
    <form className="shipment-sort-select">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <Button variant="secondary">Share</Button>
      <Text size="small">Download</Text>
    </form>
  );
};
