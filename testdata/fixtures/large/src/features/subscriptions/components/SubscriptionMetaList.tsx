import { EntityLink } from '../../../shared/components/EntityLink';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Subscription } from '../types';
import { SubscriptionColumnToggle } from './SubscriptionColumnToggle';
import { SubscriptionCommentItem } from './SubscriptionCommentItem';

type SubscriptionMetaListProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionMetaList = ({ item, onSelect, compact }: SubscriptionMetaListProps) => {
  return (
    <article className="subscription-meta-list">
      <SubscriptionCommentItem item={item} />
      <SubscriptionColumnToggle />
      <IconButton size="small" />
      <EntityLink />
    </article>
  );
};
