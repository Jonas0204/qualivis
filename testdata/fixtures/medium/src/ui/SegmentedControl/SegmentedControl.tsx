import { type ReactNode, useState } from 'react';

type SegmentedControlProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SegmentedControl = ({ children, variant, size }: SegmentedControlProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="segmented-control">
      {children}
    </div>
  );
};
