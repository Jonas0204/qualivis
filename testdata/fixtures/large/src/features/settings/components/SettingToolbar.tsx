import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { ArchiveSettingDialog } from '../dialogs/ArchiveSettingDialog';
import { SettingDateCell } from './cells/SettingDateCell';
import { SettingAssignee } from './SettingAssignee';
import { SettingNotes } from './SettingNotes';

type SettingToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const SettingToolbar = ({ onAction, disabled }: SettingToolbarProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="setting-toolbar">
      <SettingNotes items={[]} />
      <SettingAssignee />
      {open && <ArchiveSettingDialog onClose={handleClose} />}
      <SettingDateCell value="–" />
      <TableRow size="small" />
      <StatusBadge title="Status badge" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
