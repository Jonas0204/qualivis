import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Conversation } from '../types';

type ConversationAttachmentItemProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ConversationAttachmentItem({ item, onSelect, compact }: ConversationAttachmentItemProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="conversation-attachment-item">
      <Button variant="secondary">Delete</Button>
      <Checkbox />
      {renderEmpty()}
    </article>
  );
}
