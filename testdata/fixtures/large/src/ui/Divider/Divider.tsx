import { type ChangeEvent, type ReactNode, useState } from 'react';

type DividerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Divider({ children, variant, size }: DividerProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="divider">
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
}
