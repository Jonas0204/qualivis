import { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { FilePreview } from '../../../shared/components/FilePreview';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Role } from '../types';
import { RoleIdCell } from './cells/RoleIdCell';
import { RoleSkeletonRow } from './RoleSkeletonRow';

type RoleAssigneeProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleAssignee = ({ item, onSelect, compact }: RoleAssigneeProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="role-assignee">
      <RoleIdCell value={item.id} />
      <RoleSkeletonRow label="Role skeleton row" />
      <IconButton size="small" />
      <FilePreview />
      <EmptySearch />
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
};
