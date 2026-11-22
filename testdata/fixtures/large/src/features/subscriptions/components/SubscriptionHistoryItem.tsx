import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import type { Subscription } from '../types';

type SubscriptionHistoryItemProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionHistoryItem = memo(function SubscriptionHistoryItem({ item, onSelect, compact }: SubscriptionHistoryItemProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <article className="subscription-history-item">
      <Divider variant="ghost" />
      <Button variant="secondary">Import</Button>
    </article>
  );
});
