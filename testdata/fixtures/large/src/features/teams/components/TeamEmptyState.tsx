import { useState } from 'react';
import { FilterChip } from '../../../shared/components/FilterChip';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Switch } from '../../../ui/Switch/Switch';
import { TeamSearchInput } from '../forms/TeamSearchInput';
import { TeamActionsMenu } from './TeamActionsMenu';

type TeamEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TeamEmptyState = ({ label, size }: TeamEmptyStateProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="team-empty-state">
      <TeamSearchInput />
      <TeamActionsMenu />
      <StatCard />
      <Switch variant="ghost" />
      <FilterChip />
      <LoadingOverlay />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderCount(3)}
    </span>
  );
};
