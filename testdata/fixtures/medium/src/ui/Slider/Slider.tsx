import { type ChangeEvent, memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Link } from '../Link/Link';

type SliderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Slider = memo(function Slider({ children, variant, size }: SliderProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="slider">
      <Link size="small">Details</Link>
      <Box variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
});
