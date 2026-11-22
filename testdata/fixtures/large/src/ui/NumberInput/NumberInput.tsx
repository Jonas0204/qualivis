import { forwardRef, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Kbd } from '../Kbd/Kbd';

type NumberInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(({ children, variant, size }, ref) => {
  const [selected, setSelected] = useState<string | null>(null);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="number-input" ref={ref}>
      <Box />
      <Kbd variant="secondary">Export</Kbd>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
});
