import { Button } from '../../../ui/Button/Button';
import type { Conversation } from '../types';
import { ConversationCommentItem } from './ConversationCommentItem';

type ConversationNoteItemProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationNoteItem = ({ item, onSelect, compact }: ConversationNoteItemProps) => {
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <article className="conversation-note-item">
      <ConversationCommentItem item={item} />
      <Button size="small">Print</Button>
    </article>
  );
};
