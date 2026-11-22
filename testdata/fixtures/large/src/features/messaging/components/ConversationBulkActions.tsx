import { Avatar } from '../../../ui/Avatar/Avatar';
import { Modal } from '../../../ui/Modal/Modal';
import { Text } from '../../../ui/Text/Text';
import { ConversationAdvancedFields } from '../forms/ConversationAdvancedFields';
import { ConversationAttachmentItem } from './ConversationAttachmentItem';
import { ConversationPreview } from './ConversationPreview';

type ConversationBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ConversationBulkActions({ onAction, disabled }: ConversationBulkActionsProps) {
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
    <div role="toolbar" className="conversation-bulk-actions">
      <ConversationPreview />
      <ConversationAdvancedFields />
      <ConversationAttachmentItem />
      <Text variant="secondary">Apply</Text>
      <Avatar variant="ghost" />
      <Modal size="small" />
    </div>
  );
}
