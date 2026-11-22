import { memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';

type AvatarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Avatar = memo(function Avatar({ children, variant, size }: AvatarProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div className="avatar">
      <Box size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
});
