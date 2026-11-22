import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { RoleSkeletonRow } from './RoleSkeletonRow';

type RoleTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const RoleTooltip = memo(function RoleTooltip({ label, size }: RoleTooltipProps) {
  const [page, setPage] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="role-tooltip">
      <RoleSkeletonRow label="Role skeleton row" />
      <Button variant="secondary">Filter</Button>
      <Stack />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
});
