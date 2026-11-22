import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Switch } from '../../../ui/Switch/Switch';
import type { Subscription } from '../types';
import { SubscriptionIdCell } from './cells/SubscriptionIdCell';
import { SubscriptionSortSelect } from './SubscriptionSortSelect';
import { SubscriptionTagChip } from './SubscriptionTagChip';

type SubscriptionPreviewProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionPreview = ({ item, onSelect, compact }: SubscriptionPreviewProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="subscription-preview">
      <SubscriptionSortSelect />
      <SubscriptionTagChip label="Subscription tag chip" />
      <SubscriptionIdCell value={item.id} />
      <Button variant="secondary">Archive</Button>
      <Switch size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
