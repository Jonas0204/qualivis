import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Inline } from '../Inline/Inline';

type TransitionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Transition({ children, variant, size }: TransitionProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="transition">
      <Box size="small" />
      <Inline size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
}
