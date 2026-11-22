import { EmptyState } from '../../../../ui/EmptyState/EmptyState';
import { Modal } from '../../../../ui/Modal/Modal';

type MetricIdCellProps = {
  value: string;
};

export const MetricIdCell = ({ value }: MetricIdCellProps) => {
  return (
    <span className="metric-id-cell">
      <Modal size="small" />
      <EmptyState size="small" />
    </span>
  );
};
