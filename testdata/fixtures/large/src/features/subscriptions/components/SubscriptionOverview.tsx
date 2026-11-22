import { type FormEvent, useState } from 'react';
import { Countdown } from '../../../shared/components/Countdown';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { SubscriptionQuickView } from '../dialogs/SubscriptionQuickView';
import type { Subscription } from '../types';
import { SubscriptionDateCell } from './cells/SubscriptionDateCell';
import { SubscriptionOwnerCell } from './cells/SubscriptionOwnerCell';

type SubscriptionOverviewProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionOverview = ({ item, onSelect, compact }: SubscriptionOverviewProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="subscription-overview">
      {open && <SubscriptionQuickView item={item} onClose={handleClose} />}
      <SubscriptionOwnerCell value={item.id} />
      <SubscriptionDateCell value={item.id} />
      <Stack size="small" />
      <Button>Filter</Button>
      <RelativeTime title="Relative time" />
      <Countdown title="Countdown" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
