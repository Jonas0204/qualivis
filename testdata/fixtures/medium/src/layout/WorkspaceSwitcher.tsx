import { useEffect, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { DatePicker } from '../ui/DatePicker/DatePicker';
import { Heading } from '../ui/Heading/Heading';
import { IconButton } from '../ui/IconButton/IconButton';

type WorkspaceSwitcherProps = {
  title?: string;
  compact?: boolean;
};

export const WorkspaceSwitcher = ({ title, compact }: WorkspaceSwitcherProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="workspace-switcher">
      <IconButton />
      <DatePicker variant="ghost" />
      <Button size="small">Refresh</Button>
      <Heading size="small">Share</Heading>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
