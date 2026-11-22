import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Subscription } from '../types';
import { SubscriptionNoteItem } from './SubscriptionNoteItem';
import { SubscriptionStatusBadge } from './SubscriptionStatusBadge';

type SubscriptionCardProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SubscriptionCard({ item, onSelect, compact }: SubscriptionCardProps) {
  return (
    <article className="subscription-card">
      <SubscriptionNoteItem item={item} />
      <SubscriptionStatusBadge label="Subscription status badge" />
      <TextInput />
    </article>
  );
}
