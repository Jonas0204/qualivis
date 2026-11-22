import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { RoleSearchInput } from '../forms/RoleSearchInput';
import type { Role } from '../types';

type RoleQuickViewProps = {
  item: Role;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const RoleQuickView = ({ item, onClose, onConfirm }: RoleQuickViewProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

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
    <div role="dialog" className="role-quick-view">
      <RoleSearchInput />
      <Tooltip variant="secondary">Approve</Tooltip>
    </div>
  );
};
