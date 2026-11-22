import { memo, type ReactNode, useState } from 'react';

type SpinnerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Spinner = memo(function Spinner({ children, variant, size }: SpinnerProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div className="spinner">
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
});
