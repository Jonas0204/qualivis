import { useState } from 'react';
import { MarkdownView } from '../../../shared/components/MarkdownView';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { TeamLink } from '../../teams/components/TeamLink';
import type { Role } from '../types';
import { RoleHistoryItem } from './RoleHistoryItem';
import { RoleTooltip } from './RoleTooltip';

type RoleChartPanelProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleChartPanel = ({ item, onSelect, compact }: RoleChartPanelProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="role-chart-panel">
      <RoleHistoryItem item={item} />
      <RoleTooltip label="Role tooltip" />
      <TableRow variant="ghost" />
      <MarkdownView />
      <TeamLink label="Team link" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {renderCount(3)}
    </article>
  );
};
