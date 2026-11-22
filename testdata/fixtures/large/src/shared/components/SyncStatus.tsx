import { useState } from 'react';
import { Link } from '../../ui/Link/Link';
import { Switch } from '../../ui/Switch/Switch';

type SyncStatusProps = {
  title?: string;
  compact?: boolean;
};

export function SyncStatus({ title, compact }: SyncStatusProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="sync-status">
      <Link size="small">Refresh</Link>
      <Switch />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
