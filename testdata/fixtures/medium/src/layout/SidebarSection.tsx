import { type FormEvent, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Card } from '../ui/Card/Card';
import { Checkbox } from '../ui/Checkbox/Checkbox';
import { SidebarLink } from './SidebarLink';

type SidebarSectionProps = {
  title?: string;
  compact?: boolean;
};

export const SidebarSection = ({ title, compact }: SidebarSectionProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="sidebar-section">
      <SidebarLink title="Sidebar link" />
      <Button>Apply</Button>
      <Checkbox size="small" />
      <Card variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
