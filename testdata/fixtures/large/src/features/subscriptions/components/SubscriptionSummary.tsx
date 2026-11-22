import { useState } from 'react';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { SubscriptionPicker } from '../forms/SubscriptionPicker';
import type { Subscription } from '../types';
import { SubscriptionOwnerCell } from './cells/SubscriptionOwnerCell';

type SubscriptionSummaryProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionSummary = ({ item, onSelect, compact }: SubscriptionSummaryProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="subscription-summary">
      <SubscriptionPicker />
      <SubscriptionOwnerCell value={item.id} />
      <KeyValueList variant="ghost" />
      <Avatar />
      <IconButton />
      <InfiniteList items={[item]} />
      <UserAvatar />
    </article>
  );
};
