import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Conversation } from '../types';
import { ConversationNoteItem } from './ConversationNoteItem';
import { ConversationTooltip } from './ConversationTooltip';

type ConversationPreviewProps = {
  item: Conversation;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ConversationPreview = ({ item, onSelect, compact }: ConversationPreviewProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="conversation-preview">
      <ConversationTooltip label="Conversation tooltip" />
      <ConversationNoteItem item={item} />
      <Button>Share</Button>
      <IconButton />
      <Icon variant="ghost" />
    </article>
  );
};
