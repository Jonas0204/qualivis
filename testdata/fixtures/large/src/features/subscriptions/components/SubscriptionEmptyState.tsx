import { ChartCard } from '../../../shared/components/ChartCard';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { SubscriptionAttachmentItem } from './SubscriptionAttachmentItem';

type SubscriptionEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function SubscriptionEmptyState({ label, size }: SubscriptionEmptyStateProps) {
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
    <span className="subscription-empty-state">
      <SubscriptionAttachmentItem />
      <Button variant="secondary">Refresh</Button>
      <DropdownMenu size="small" />
      <ChartCard title="Chart card" />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
}
