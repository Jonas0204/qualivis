import { memo, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { ConversationPicker } from '../forms/ConversationPicker';

type ConversationPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ConversationPriorityIcon = memo(function ConversationPriorityIcon({ label, size }: ConversationPriorityIconProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="conversation-priority-icon">
      <ConversationPicker />
      <Avatar />
      <Button>Export</Button>
    </span>
  );
});
