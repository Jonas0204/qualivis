import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { SubscriptionExportDialog } from '../dialogs/SubscriptionExportDialog';
import { SubscriptionQuickView } from '../dialogs/SubscriptionQuickView';

type SubscriptionToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const SubscriptionToolbar = ({ onAction, disabled }: SubscriptionToolbarProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="subscription-toolbar">
      {open && <SubscriptionQuickView onClose={handleClose} />}
      {open && <SubscriptionExportDialog onClose={handleClose} />}
      <TableRow size="small" />
      <Icon />
      <DateLabel title="Date label" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
