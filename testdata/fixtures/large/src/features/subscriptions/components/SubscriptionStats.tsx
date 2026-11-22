import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Stack } from '../../../ui/Stack/Stack';
import { SubscriptionQuickView } from '../dialogs/SubscriptionQuickView';
import type { Subscription } from '../types';
import { SubscriptionCard } from './SubscriptionCard';
import { SubscriptionChartPanel } from './SubscriptionChartPanel';
import { SubscriptionCommentItem } from './SubscriptionCommentItem';
import { SubscriptionPreview } from './SubscriptionPreview';
import { SubscriptionSortSelect } from './SubscriptionSortSelect';

type SubscriptionStatsProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionStats = ({ item, onSelect, compact }: SubscriptionStatsProps) => {
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="subscription-stats">
      <SubscriptionPreview item={item} />
      <SubscriptionCard item={item} />
      {open && <SubscriptionQuickView item={item} onClose={handleClose} />}
      <SubscriptionChartPanel item={item} />
      <SubscriptionSortSelect />
      <SubscriptionCommentItem item={item} />
      <Card />
      <Button size="small">Share</Button>
      <Stack />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
