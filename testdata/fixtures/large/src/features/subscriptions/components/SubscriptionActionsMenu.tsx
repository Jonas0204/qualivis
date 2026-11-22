import { memo, useState } from 'react';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';

type SubscriptionActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const SubscriptionActionsMenu = memo(function SubscriptionActionsMenu({ onAction, disabled }: SubscriptionActionsMenuProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="subscription-actions-menu">
      <Toolbar variant="ghost" />
    </div>
  );
});
