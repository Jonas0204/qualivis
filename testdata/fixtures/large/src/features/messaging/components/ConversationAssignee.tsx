import { useEffect, useState } from 'react';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Modal } from '../../../ui/Modal/Modal';
import { Table } from '../../../ui/Table/Table';
import { Tag } from '../../../ui/Tag/Tag';
import type { Conversation } from '../types';
import { ConversationCommentItem } from './ConversationCommentItem';
import { ConversationLink } from './ConversationLink';

type ConversationAssigneeProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationAssignee = ({ item, onSelect, compact }: ConversationAssigneeProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="conversation-assignee">
      <ConversationCommentItem item={item} />
      <ConversationLink label="Conversation link" />
      <Tag>Download</Tag>
      <Table variant="ghost" />
      <Modal />
      <PermissionGate />
      <UserAvatar />
    </article>
  );
};
