import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { FormField } from '../../../ui/FormField/FormField';
import { Inline } from '../../../ui/Inline/Inline';
import { WidgetPicker } from '../../dashboard/forms/WidgetPicker';
import { MetricColumnToggle } from './MetricColumnToggle';
import { MetricLink } from './MetricLink';

type MetricEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MetricEmptyState({ label, size }: MetricEmptyStateProps) {
  return (
    <span className="metric-empty-state">
      <MetricLink label="Metric link" />
      <MetricColumnToggle />
      <FormField variant="ghost" />
      <Inline variant="ghost" />
      <TrendIndicator />
      <WidgetPicker />
    </span>
  );
}
