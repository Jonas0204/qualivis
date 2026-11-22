import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Subscription } from '../types';
import { SubscriptionAttachmentItem } from './SubscriptionAttachmentItem';
import { SubscriptionCommentItem } from './SubscriptionCommentItem';
import { SubscriptionPriorityIcon } from './SubscriptionPriorityIcon';

type SubscriptionHistoryProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function SubscriptionHistory({ items, onSelect, loading }: SubscriptionHistoryProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-history">
      {items.map(item => (
        <SubscriptionCommentItem key={item.id} item={item} />
      ))}
      <SubscriptionPriorityIcon label="Subscription priority icon" />
      {items.map(item => (
        <SubscriptionAttachmentItem key={item.id} item={item} />
      ))}
      <Button size="small">Refresh</Button>
    </section>
  );
}
