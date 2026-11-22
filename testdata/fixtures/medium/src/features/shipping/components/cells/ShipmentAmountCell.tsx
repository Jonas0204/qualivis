import { memo } from 'react';
import { Pagination } from '../../../../ui/Pagination/Pagination';
import { ShipmentOwnerCell } from './ShipmentOwnerCell';

type ShipmentAmountCellProps = {
  value: string;
};

export const ShipmentAmountCell = memo(function ShipmentAmountCell({ value }: ShipmentAmountCellProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="shipment-amount-cell">
      <ShipmentOwnerCell value="–" />
      <Pagination />
    </span>
  );
});
