import { useState } from 'react';
import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { Button } from '../../../ui/Button/Button';
import type { Subscription } from '../types';
import { SubscriptionAmountCell } from './cells/SubscriptionAmountCell';
import { SubscriptionActionsMenu } from './SubscriptionActionsMenu';
import { SubscriptionAttachmentItem } from './SubscriptionAttachmentItem';

type SubscriptionRowProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionRow = ({ item, onSelect, compact }: SubscriptionRowProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="subscription-row">
      <SubscriptionAmountCell value={item.id} />
      <SubscriptionActionsMenu />
      <SubscriptionAttachmentItem item={item} />
      <Button variant="secondary">Duplicate</Button>
      <WidgetFrame />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};
