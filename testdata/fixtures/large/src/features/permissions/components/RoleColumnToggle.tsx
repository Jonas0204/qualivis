import { TableCell } from '../../../ui/TableCell/TableCell';

type RoleColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const RoleColumnToggle = ({ onAction, disabled }: RoleColumnToggleProps) => {
  return (
    <div role="toolbar" className="role-column-toggle">
      <TableCell variant="ghost" />
    </div>
  );
};
