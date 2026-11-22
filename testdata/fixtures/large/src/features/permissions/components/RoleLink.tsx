import { Icon } from '../../../ui/Icon/Icon';

type RoleLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const RoleLink = ({ label, size }: RoleLinkProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="role-link">
      <Icon />
      <span className="count">{formatCount(1250)}</span>
    </span>
  );
};
