import { Menu } from '../../../../ui/Menu/Menu';
import { Spinner } from '../../../../ui/Spinner/Spinner';
import { RoleSkeletonRow } from '../RoleSkeletonRow';

type RoleAmountCellProps = {
  value: string;
};

export function RoleAmountCell({ value }: RoleAmountCellProps) {
  return (
    <span className="role-amount-cell">
      <RoleSkeletonRow label="Role skeleton row" />
      <Spinner size="small" />
      <Menu />
    </span>
  );
}
