import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { RoleOwnerCell } from '../components/cells/RoleOwnerCell';
import { RoleActionsMenu } from '../components/RoleActionsMenu';
import { RoleSortSelect } from '../components/RoleSortSelect';
import type { Role } from '../types';

type DeleteRoleDialogProps = {
  item: Role;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteRoleDialog = ({ item, onClose, onConfirm }: DeleteRoleDialogProps) => {
  return (
    <div role="dialog" className="delete-role-dialog">
      <RoleActionsMenu />
      <RoleSortSelect />
      <RoleOwnerCell value={item.id} />
      <Select />
      <TableRow variant="ghost" />
      <Button>Archive</Button>
    </div>
  );
};
