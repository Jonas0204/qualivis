import { Button } from '../../../ui/Button/Button';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { Tag } from '../../../ui/Tag/Tag';
import { MemberAvatar } from '../../users/components/MemberAvatar';
import type { Conversation } from '../types';
import { ConversationAssignee } from './ConversationAssignee';
import { ConversationNotes } from './ConversationNotes';
import { ConversationPriorityIcon } from './ConversationPriorityIcon';
import { ConversationSkeletonRow } from './ConversationSkeletonRow';
import { ConversationSummary } from './ConversationSummary';

type ConversationDetailHeaderProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ConversationDetailHeader({ item, onSelect, compact }: ConversationDetailHeaderProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="conversation-detail-header">
      <ConversationAssignee item={item} />
      <ConversationSummary item={item} />
      <ConversationNotes items={[item]} />
      <ConversationPriorityIcon label="Conversation priority icon" />
      <ConversationSkeletonRow label="Conversation skeleton row" />
      <Button>Apply</Button>
      <Tag variant="secondary">Reject</Tag>
      <Tabs size="small" />
      <MemberAvatar label="Member avatar" />
    </article>
  );
}
