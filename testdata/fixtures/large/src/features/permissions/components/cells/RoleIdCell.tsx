import { Checkbox } from '../../../../ui/Checkbox/Checkbox';
import { RoleAmountCell } from './RoleAmountCell';

type RoleIdCellProps = {
  value: string;
};

export const RoleIdCell = ({ value }: RoleIdCellProps) => {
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
    <span className="role-id-cell">
      <RoleAmountCell value="–" />
      <Checkbox variant="ghost" />
    </span>
  );
};
