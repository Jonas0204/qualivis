import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Badge } from '../../../ui/Badge/Badge';
import { DeleteSubscriptionDialog } from '../dialogs/DeleteSubscriptionDialog';
import { SubscriptionAssignee } from './SubscriptionAssignee';
import { SubscriptionComments } from './SubscriptionComments';

type SubscriptionTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function SubscriptionTabs({ onAction, disabled }: SubscriptionTabsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="subscription-tabs">
      <SubscriptionComments items={[]} />
      {open && <DeleteSubscriptionDialog onClose={handleClose} />}
      <SubscriptionAssignee />
      <Badge>Print</Badge>
      <UserAvatar />
      <UserName title="User name" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
