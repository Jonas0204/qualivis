import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { Divider } from '../../../ui/Divider/Divider';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Stack } from '../../../ui/Stack/Stack';
import type { Conversation } from '../types';
import { ConversationActionsMenu } from './ConversationActionsMenu';
import { ConversationCommentItem } from './ConversationCommentItem';

type ConversationChartPanelProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ConversationChartPanel({ item, onSelect, compact }: ConversationChartPanelProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="conversation-chart-panel">
      <ConversationCommentItem item={item} />
      <ConversationActionsMenu />
      <Divider size="small" />
      <Stack variant="ghost" />
      <Spinner />
      <RichTextEditor />
    </article>
  );
}
