import { useState } from 'react';
import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { KpiTile } from '../../../shared/components/KpiTile';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Stack } from '../../../ui/Stack/Stack';
import { Text } from '../../../ui/Text/Text';
import { DeleteMemberDialog } from '../dialogs/DeleteMemberDialog';
import { MemberActionsMenu } from './MemberActionsMenu';
import { MemberNotes } from './MemberNotes';

type MemberBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const MemberBulkActions = ({ onAction, disabled }: MemberBulkActionsProps) => {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="member-bulk-actions">
      {open && <DeleteMemberDialog onClose={handleClose} />}
      <MemberNotes items={[]} />
      <MemberActionsMenu />
      <Text>Share</Text>
      <Stack size="small" />
      <Checkbox size="small" />
      <KpiTile />
      <CurrencySelect />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
