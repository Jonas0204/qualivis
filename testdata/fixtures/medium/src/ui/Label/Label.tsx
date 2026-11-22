import { memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Link } from '../Link/Link';

type LabelProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Label = memo(function Label({ children, variant, size }: LabelProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="label">
      <Link size="small">Edit</Link>
      <Box />
      <button type="button" onClick={handleOpen}>Open</button>
      {renderEmpty()}
      {children}
    </div>
  );
});
