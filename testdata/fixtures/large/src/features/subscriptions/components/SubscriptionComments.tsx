import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';
import type { Subscription } from '../types';
import { SubscriptionAmountCell } from './cells/SubscriptionAmountCell';
import { SubscriptionSkeletonRow } from './SubscriptionSkeletonRow';
import { SubscriptionStatusBadge } from './SubscriptionStatusBadge';

type SubscriptionCommentsProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function SubscriptionComments({ items, onSelect, loading }: SubscriptionCommentsProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-comments">
      <SubscriptionStatusBadge label="Subscription status badge" />
      <SubscriptionSkeletonRow label="Subscription skeleton row" />
      {items.map(item => (
        <SubscriptionAmountCell key={item.id} value={item.id} />
      ))}
      <EmptyState variant="ghost" />
      <Icon />
      <Text size="small">Assign</Text>
    </section>
  );
}
