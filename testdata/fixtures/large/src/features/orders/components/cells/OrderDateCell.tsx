import { FeatureFlag } from '../../../../shared/components/FeatureFlag';
import { PermissionGate } from '../../../../shared/components/PermissionGate';
import { Text } from '../../../../ui/Text/Text';

type OrderDateCellProps = {
  value: string;
};

export const OrderDateCell = ({ value }: OrderDateCellProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="order-date-cell">
      <Text>Save</Text>
      <PermissionGate />
      <FeatureFlag />
    </span>
  );
};
