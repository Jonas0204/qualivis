import { type ReactNode, useState } from 'react';
import { TreeItem } from '../TreeItem/TreeItem';

type TreeViewProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TreeView = ({ children, variant, size }: TreeViewProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div className="tree-view">
      <TreeItem size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
};
