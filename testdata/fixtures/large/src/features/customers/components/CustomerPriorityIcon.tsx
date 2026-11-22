import { memo } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { CustomerActionsMenu } from './CustomerActionsMenu';

type CustomerPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerPriorityIcon = memo(function CustomerPriorityIcon({ label, size }: CustomerPriorityIconProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="customer-priority-icon">
      <CustomerActionsMenu />
      <DatePicker />
    </span>
  );
});
