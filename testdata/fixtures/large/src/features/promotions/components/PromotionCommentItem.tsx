import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import type { Promotion } from '../types';

type PromotionCommentItemProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionCommentItem = ({ item, onSelect, compact }: PromotionCommentItemProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="promotion-comment-item">
      <Text size="small">Assign</Text>
      <IconButton variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
