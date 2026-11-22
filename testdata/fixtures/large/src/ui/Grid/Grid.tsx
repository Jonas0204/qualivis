import { type ChangeEvent, memo, type ReactNode, useState } from 'react';

type GridProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Grid = memo(function Grid({ children, variant, size }: GridProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="grid">
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
});
