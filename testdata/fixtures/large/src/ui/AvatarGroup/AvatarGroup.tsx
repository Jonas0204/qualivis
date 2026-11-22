import { type ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar';

type AvatarGroupProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function AvatarGroup({ children, variant, size }: AvatarGroupProps) {
  return (
    <div className="avatar-group">
      <Avatar size="small" />
      {children}
    </div>
  );
}
