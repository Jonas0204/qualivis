import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ConversationAdvancedFields } from '../forms/ConversationAdvancedFields';
import { ConversationGeneralFields } from '../forms/ConversationGeneralFields';
import type { Conversation } from '../types';
import { ConversationActionsMenu } from './ConversationActionsMenu';
import { ConversationAssignee } from './ConversationAssignee';
import { ConversationCommentItem } from './ConversationCommentItem';
import { ConversationNotes } from './ConversationNotes';

type ConversationTableProps = {
  items: Conversation[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ConversationTable({ items, onSelect, loading }: ConversationTableProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="conversation-table">
      <ConversationAdvancedFields />
      <ConversationNotes items={items} />
      <ConversationAssignee item={items[0]} />
      <ConversationGeneralFields />
      {items.map(item => (
        <ConversationCommentItem key={item.id} item={item} />
      ))}
      <ConversationActionsMenu />
      <DropdownMenu size="small" />
      <Tooltip variant="secondary">Save</Tooltip>
    </section>
  );
}
