import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { SubscriptionAdvancedFields } from '../forms/SubscriptionAdvancedFields';
import { SubscriptionTooltip } from './SubscriptionTooltip';

type SubscriptionTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function SubscriptionTagChip({ label, size }: SubscriptionTagChipProps) {
  return (
    <span className="subscription-tag-chip">
      <SubscriptionTooltip label="Subscription tooltip" />
      <SubscriptionAdvancedFields />
      <Table />
      <Button>Share</Button>
    </span>
  );
}
