import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { CustomerCommentItem } from './CustomerCommentItem';

type CustomerSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CustomerSkeletonRow({ label, size }: CustomerSkeletonRowProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="customer-skeleton-row">
      <CustomerCommentItem />
      <Tooltip size="small">Reject</Tooltip>
      <DatePicker />
    </span>
  );
}
