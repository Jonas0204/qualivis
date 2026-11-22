import { memo, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

type ReviewAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReviewAvatar = memo(function ReviewAvatar({ label, size }: ReviewAvatarProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="review-avatar">
      <Avatar size="small" />
      <Tooltip size="small">Send</Tooltip>
    </span>
  );
});
