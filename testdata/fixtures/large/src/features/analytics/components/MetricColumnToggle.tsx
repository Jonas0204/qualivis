import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetLink } from '../../dashboard/components/WidgetLink';

type MetricColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MetricColumnToggle({ onAction, disabled }: MetricColumnToggleProps) {
  return (
    <div role="toolbar" className="metric-column-toggle">
      <Button size="small">Save</Button>
      <Icon size="small" />
      <WidgetLink label="Widget link" />
    </div>
  );
}
