import { type ChangeEvent, type ReactNode, useState } from 'react';

type KeyValueListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function KeyValueList({ children, variant, size }: KeyValueListProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="key-value-list">
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
}
