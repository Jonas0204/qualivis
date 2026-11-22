import { forwardRef, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

type IconButtonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const IconButton = forwardRef<HTMLElement, IconButtonProps>(({ children, variant, size }, ref) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="icon-button" ref={ref}>
      <Icon />
      <VisuallyHidden variant="ghost" />
      <Box variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
});
