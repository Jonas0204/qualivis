import { type ChangeEvent, type ReactNode, useState } from 'react';

type TabPanelProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TabPanel({ children, variant, size }: TabPanelProps) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="tab-panel">
      {children}
    </div>
  );
}
