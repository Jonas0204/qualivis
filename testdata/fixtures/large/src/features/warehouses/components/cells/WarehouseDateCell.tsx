import { memo } from 'react';
import { Divider } from '../../../../ui/Divider/Divider';
import { StatCard } from '../../../../ui/StatCard/StatCard';

type WarehouseDateCellProps = {
  value: string;
};

export const WarehouseDateCell = memo(function WarehouseDateCell({ value }: WarehouseDateCellProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="warehouse-date-cell">
      <Divider variant="ghost" />
      <StatCard size="small" />
    </span>
  );
});
