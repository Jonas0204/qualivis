import { useState } from 'react';
import { WatchButton } from '../../../shared/components/WatchButton';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Stack } from '../../../ui/Stack/Stack';
import { RoleDateCell } from '../components/cells/RoleDateCell';
import { RoleCommentItem } from '../components/RoleCommentItem';
import { RolePicker } from '../forms/RolePicker';
import type { Role } from '../types';

type RoleExportDialogProps = {
  item: Role;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const RoleExportDialog = ({ item, onClose, onConfirm }: RoleExportDialogProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="dialog" className="role-export-dialog">
      <RoleDateCell value={item.id} />
      <RolePicker />
      <RoleCommentItem item={item} />
      <Checkbox variant="ghost" />
      <Stack variant="ghost" />
      <WatchButton />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
