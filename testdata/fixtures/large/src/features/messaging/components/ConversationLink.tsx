import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

type ConversationLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ConversationLink = ({ label, size }: ConversationLinkProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="conversation-link">
      <Tooltip>Save</Tooltip>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </span>
  );
};
