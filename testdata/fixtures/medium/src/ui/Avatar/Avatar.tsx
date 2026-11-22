import { memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';

type AvatarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Avatar = memo(function Avatar({ children, variant, size }: AvatarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="avatar">
      <Box variant="ghost" />
      {children}
    </div>
  );
});
