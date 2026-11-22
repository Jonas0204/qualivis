import { useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Icon } from '../../../ui/Icon/Icon';
import { TeamCard } from '../../teams/components/TeamCard';
import { RoleAssignee } from './RoleAssignee';
import { RoleTags } from './RoleTags';

type RoleBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function RoleBulkActions({ onAction, disabled }: RoleBulkActionsProps) {
  const [page, setPage] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div role="toolbar" className="role-bulk-actions">
      <RoleTags items={[]} />
      <RoleAssignee />
      <DatePicker variant="ghost" />
      <Icon size="small" />
      <EmptyState variant="ghost" />
      <UserAvatar />
      <EntityLink />
      <TeamCard />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
}
