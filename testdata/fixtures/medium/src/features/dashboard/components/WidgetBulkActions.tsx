import { RelativeTime } from '../../../shared/components/RelativeTime';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { WidgetChartPanel } from './WidgetChartPanel';

type WidgetBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetBulkActions({ onAction, disabled }: WidgetBulkActionsProps) {
  return (
    <div role="toolbar" className="widget-bulk-actions">
      <WidgetChartPanel />
      <Button>Reject</Button>
      <RelativeTime />
      <UserAvatar />
    </div>
  );
}
