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
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="toolbar">
      <FocusTrap variant="ghost" />
      <Box variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {children}
    </div>
  );
}
