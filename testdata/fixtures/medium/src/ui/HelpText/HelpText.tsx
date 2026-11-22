import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Stack } from '../Stack/Stack';

type HelpTextProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function HelpText({ children, variant, size }: HelpTextProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="help-text">
      <Box size="small" />
      <Stack variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {renderEmpty()}
      {children}
    </div>
  );
}
