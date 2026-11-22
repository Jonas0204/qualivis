import { DatePicker } from '../../../../ui/DatePicker/DatePicker';

type ShipmentIdCellProps = {
  value: string;
};

export function ShipmentIdCell({ value }: ShipmentIdCellProps) {
  return (
    <span className="shipment-id-cell">
      <DatePicker variant="ghost" />
    </span>
  );
}
