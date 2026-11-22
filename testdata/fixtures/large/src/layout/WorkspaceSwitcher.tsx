import { useState } from 'react';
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div className="workspace-switcher">
      <IconButton size="small" />
      <DatePicker variant="ghost" />
      <Button>Export</Button>
      <Heading>Filter</Heading>
    </div>
  );
};
