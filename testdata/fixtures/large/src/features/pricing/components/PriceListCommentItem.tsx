import { memo } from 'react';
import { Text } from '../../../ui/Text/Text';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { PriceList } from '../types';

type PriceListCommentItemProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PriceListCommentItem = memo(function PriceListCommentItem({ item, onSelect, compact }: PriceListCommentItemProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="price-list-comment-item">
      <TextInput size="small" />
      <Text>Assign</Text>
    </article>
  );
});
