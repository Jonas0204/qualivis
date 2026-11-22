import { useState } from 'react';
import { ActivityFeed } from '../../../shared/components/ActivityFeed';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';

type CategoryAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CategoryAvatar({ label, size }: CategoryAvatarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="category-avatar">
      <Button variant="secondary">Edit</Button>
      <SyncStatus />
      <ActivityFeed items={[]} />
    </span>
  );
}
