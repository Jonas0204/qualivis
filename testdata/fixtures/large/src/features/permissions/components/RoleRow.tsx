import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Modal } from '../../../ui/Modal/Modal';
import type { Role } from '../types';
import { RoleDateCell } from './cells/RoleDateCell';
import { RolePriorityIcon } from './RolePriorityIcon';

type RoleRowProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleRow = ({ item, onSelect, compact }: RoleRowProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="role-row">
      <RoleDateCell value={item.id} />
      <RolePriorityIcon label="Role priority icon" />
      <Modal variant="ghost" />
      <Button>Print</Button>
      <IconButton size="small" />
    </article>
  );
};
