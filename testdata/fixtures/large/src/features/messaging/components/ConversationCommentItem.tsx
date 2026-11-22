import { Button } from '../../../ui/Button/Button';
import type { Conversation } from '../types';

type ConversationCommentItemProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationCommentItem = ({ item, onSelect, compact }: ConversationCommentItemProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <article className="conversation-comment-item">
      <Button size="small">Cancel</Button>
      <strong>{formatAmount(129900)}</strong>
      {renderCount(3)}
    </article>
  );
};
