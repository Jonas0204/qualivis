import { EmailLink } from '../../../shared/components/EmailLink';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { Stack } from '../../../ui/Stack/Stack';
import type { Conversation } from '../types';
import { ConversationLink } from './ConversationLink';
import { ConversationPriorityIcon } from './ConversationPriorityIcon';

type ConversationSummaryProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationSummary = ({ item, onSelect, compact }: ConversationSummaryProps) => {
  return (
    <article className="conversation-summary">
      <ConversationLink label="Conversation link" />
      <ConversationPriorityIcon label="Conversation priority icon" />
      <Stack />
      <HelpTooltip />
      <EmailLink title="Email link" />
    </article>
  );
};
