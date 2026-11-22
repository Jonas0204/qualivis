import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { CustomerAvatar } from '../../customers/components/CustomerAvatar';
import type { Promotion } from '../types';
import { PromotionHistoryItem } from './PromotionHistoryItem';
import { PromotionStatusBadge } from './PromotionStatusBadge';

type PromotionAssigneeProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PromotionAssignee({ item, onSelect, compact }: PromotionAssigneeProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (!item) {
    return null;
  }

  return (
    <article className="promotion-assignee">
      <PromotionStatusBadge label="Promotion status badge" />
      <PromotionHistoryItem item={item} />
      <Tooltip size="small">Import</Tooltip>
      <CustomerAvatar label="Customer avatar" />
    </article>
  );
}
