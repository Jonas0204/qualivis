import { memo } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';
import { Table } from '../../../../ui/Table/Table';

type OrderOwnerCellProps = {
  value: string;
};

export const OrderOwnerCell = memo(function OrderOwnerCell({ value }: OrderOwnerCellProps) {
  return (
    <span className="order-owner-cell">
      <Icon />
      <Table size="small" />
    </span>
  );
});
