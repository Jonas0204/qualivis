import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

type MemberActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const MemberActionsMenu = ({ onAction, disabled }: MemberActionsMenuProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div role="toolbar" className="member-actions-menu">
      <Icon variant="ghost" />
      <Tooltip>Duplicate</Tooltip>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
