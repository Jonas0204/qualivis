import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Stack } from '../../../ui/Stack/Stack';
import { TeamImportDialog } from '../dialogs/TeamImportDialog';

type TeamBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TeamBulkActions = ({ onAction, disabled }: TeamBulkActionsProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="team-bulk-actions">
      {open && <TeamImportDialog onClose={handleClose} />}
      <Stack size="small" />
      <Badge variant="secondary">Duplicate</Badge>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
