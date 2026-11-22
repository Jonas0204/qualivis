import { type ChangeEvent, useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { Divider } from '../../../ui/Divider/Divider';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Order } from '../types';
import { OrderActionsMenu } from './OrderActionsMenu';
import { OrderLink } from './OrderLink';

type OrderPreviewProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderPreview({ item, onSelect, compact }: OrderPreviewProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-preview">
      <OrderLink label="Order link" />
      <OrderActionsMenu />
      <Divider />
      <DropdownMenu variant="ghost" />
      <InfiniteList items={[item]} />
      <CopyableId />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
}
