import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Heading } from '../../ui/Heading/Heading';
import { Spinner } from '../../ui/Spinner/Spinner';

type UserAvatarProps = {
  title?: string;
  compact?: boolean;
};

export function UserAvatar({ title, compact }: UserAvatarProps) {
  const [expanded, setExpanded] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="user-avatar">
      <Heading size="small">Reject</Heading>
      <Spinner size="small" />
      <Alert>Archive</Alert>
    </div>
  );
}
