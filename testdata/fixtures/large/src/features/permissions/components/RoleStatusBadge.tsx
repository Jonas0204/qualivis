import { Link } from '../../../ui/Link/Link';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { RoleSortSelect } from './RoleSortSelect';

type RoleStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function RoleStatusBadge({ label, size }: RoleStatusBadgeProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="role-status-badge">
      <RoleSortSelect />
      <Toolbar />
      <Link>Reject</Link>
    </span>
  );
}
