import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetStats } from './WidgetStats';

type WidgetActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WidgetActionsMenu = ({ onAction, disabled }: WidgetActionsMenuProps) => {
  return (
    <div role="toolbar" className="widget-actions-menu">
      <WidgetStats />
      <Badge variant="secondary">Archive</Badge>
      <Icon />
    </div>
  );
};
