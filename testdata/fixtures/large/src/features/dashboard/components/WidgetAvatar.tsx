import { memo, useState } from 'react';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Menu } from '../../../ui/Menu/Menu';

type WidgetAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetAvatar = memo(function WidgetAvatar({ label, size }: WidgetAvatarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="widget-avatar">
      <Menu size="small" />
      <PriorityBadge />
      <UserAvatar />
    </span>
  );
});
