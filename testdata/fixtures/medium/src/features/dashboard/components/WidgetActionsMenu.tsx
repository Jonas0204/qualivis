import { memo, useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

type WidgetActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WidgetActionsMenu = memo(function WidgetActionsMenu({ onAction, disabled }: WidgetActionsMenuProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="widget-actions-menu">
      <Tooltip variant="secondary">Duplicate</Tooltip>
    </div>
  );
});
