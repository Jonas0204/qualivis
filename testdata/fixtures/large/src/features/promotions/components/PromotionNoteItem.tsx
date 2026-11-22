import { ActivityItem } from '../../../shared/components/ActivityItem';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Promotion } from '../types';
import { PromotionDateCell } from './cells/PromotionDateCell';

type PromotionNoteItemProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionNoteItem = ({ item, onSelect, compact }: PromotionNoteItemProps) => {
  return (
    <article className="promotion-note-item">
      <PromotionDateCell value={item.id} />
      <Text variant="secondary">Filter</Text>
      <Button variant="secondary">Share</Button>
      <UserAvatar title="User avatar" />
      <ActivityItem />
    </article>
  );
};
