import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Inline } from '../../../ui/Inline/Inline';
import { SubscriptionCommentItem } from '../components/SubscriptionCommentItem';
import { SubscriptionSortSelect } from '../components/SubscriptionSortSelect';
import { SubscriptionTooltip } from '../components/SubscriptionTooltip';
import type { Subscription } from '../types';

type DeleteSubscriptionDialogProps = {
  item: Subscription;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteSubscriptionDialog = ({ item, onClose, onConfirm }: DeleteSubscriptionDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div role="dialog" className="delete-subscription-dialog">
      <SubscriptionTooltip label="Subscription tooltip" />
      <SubscriptionSortSelect />
      <SubscriptionCommentItem item={item} />
      <Heading size="small">Send</Heading>
      <Inline size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
