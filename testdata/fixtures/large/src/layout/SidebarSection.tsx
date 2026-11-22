import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Card } from '../ui/Card/Card';
import { Checkbox } from '../ui/Checkbox/Checkbox';
import { SidebarLink } from './SidebarLink';

type SidebarSectionProps = {
  title?: string;
  compact?: boolean;
};

export const SidebarSection = ({ title, compact }: SidebarSectionProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="sidebar-section">
      <SidebarLink />
      <Button size="small">Save</Button>
      <Checkbox variant="ghost" />
      <Card variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
