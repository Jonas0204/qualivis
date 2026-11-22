import { type ChangeEvent, forwardRef, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Kbd } from '../Kbd/Kbd';

type NumberInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(({ children, variant, size }, ref) => {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="number-input" ref={ref}>
      <Box variant="ghost" />
      <Kbd variant="secondary">Filter</Kbd>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
});
