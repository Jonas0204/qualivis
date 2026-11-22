import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { MemberAdvancedFields } from '../forms/MemberAdvancedFields';
import { MemberChartPanel } from './MemberChartPanel';
import { MemberHistory } from './MemberHistory';
import { MemberStatusBadge } from './MemberStatusBadge';
import { MemberTags } from './MemberTags';

type MemberTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const MemberTabs = ({ onAction, disabled }: MemberTabsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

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

  return (
    <div role="toolbar" className="member-tabs">
      <MemberChartPanel />
      <MemberTags items={[]} />
      <MemberHistory items={[]} />
      <MemberAdvancedFields />
      <MemberStatusBadge label="Member status badge" />
      <Avatar size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
