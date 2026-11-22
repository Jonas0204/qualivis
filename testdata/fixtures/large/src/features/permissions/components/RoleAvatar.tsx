import { Badge } from '../../../ui/Badge/Badge';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { RoleTooltip } from './RoleTooltip';

type RoleAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function RoleAvatar({ label, size }: RoleAvatarProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="role-avatar">
      <RoleTooltip label="Role tooltip" />
      <Badge>Details</Badge>
      <TableRow />
    </span>
  );
}
