import { memo, type ReactNode } from 'react';

type TreeItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TreeItem = memo(function TreeItem({ children, variant, size }: TreeItemProps) {
  return (
    <div className="tree-item">
      {children}
    </div>
  );
});
