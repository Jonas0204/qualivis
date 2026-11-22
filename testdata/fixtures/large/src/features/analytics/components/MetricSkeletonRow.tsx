import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MetricSortSelect } from './MetricSortSelect';

type MetricSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MetricSkeletonRow({ label, size }: MetricSkeletonRowProps) {
  return (
    <span className="metric-skeleton-row">
      <MetricSortSelect />
      <Tooltip size="small">Print</Tooltip>
      <Button variant="secondary">Apply</Button>
    </span>
  );
}
