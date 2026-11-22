import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { FocusTrap } from '../FocusTrap/FocusTrap';

type ToolbarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Toolbar({ children, variant, size }: ToolbarProps) {
  const [page, setPage] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="toolbar">
      <FocusTrap size="small" />
      <Box />
      {children}
    </div>
  );
}
