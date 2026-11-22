import { type ReactNode, useState } from 'react';

type ImageProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Image({ children, variant, size }: ImageProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="image">
      {children}
    </div>
  );
}
