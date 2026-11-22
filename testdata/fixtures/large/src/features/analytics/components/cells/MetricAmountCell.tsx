import { EntityPicker } from '../../../../shared/components/EntityPicker';
import { ErrorBoundaryFallback } from '../../../../shared/components/ErrorBoundaryFallback';
import { Avatar } from '../../../../ui/Avatar/Avatar';
import { Icon } from '../../../../ui/Icon/Icon';

type MetricAmountCellProps = {
  value: string;
};

export const MetricAmountCell = ({ value }: MetricAmountCellProps) => {
  return (
    <span className="metric-amount-cell">
      <Icon />
      <Avatar />
      <ErrorBoundaryFallback />
      <EntityPicker />
    </span>
  );
};
