import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Team } from '../types';
import { TeamSkeletonRow } from './TeamSkeletonRow';

type TeamAttachmentsProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function TeamAttachments({ items, onSelect, loading }: TeamAttachmentsProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="team-attachments">
      <TeamSkeletonRow label="Team skeleton row" />
      <Toolbar size="small" />
      <Icon />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Details 1</dt>
        <dd>refresh</dd>
        <dt>Send 2</dt>
        <dd>clear</dd>
        <dt>Print 3</dt>
        <dd>refresh</dd>
        <dt>Clear 4</dt>
        <dd>duplicate</dd>
        <dt>Refresh 5</dt>
        <dd>filter</dd>
        <dt>Share 6</dt>
        <dd>import</dd>
        <dt>Export 7</dt>
        <dd>clear</dd>
      </dl>
    </section>
  );
}
