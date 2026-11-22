import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';
import { Modal } from '../../../ui/Modal/Modal';
import type { Conversation } from '../types';
import { ConversationActionsMenu } from './ConversationActionsMenu';
import { ConversationTooltip } from './ConversationTooltip';

type ConversationCardProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationCard = ({ item, onSelect, compact }: ConversationCardProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <article className="conversation-card">
      <ConversationActionsMenu />
      <ConversationTooltip label="Conversation tooltip" />
      <Modal size="small" />
      <Menu size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
};
