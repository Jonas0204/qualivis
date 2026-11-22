import { memo } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableRow } from '../../../ui/TableRow/TableRow';

type MetricLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MetricLink = memo(function MetricLink({ label, size }: MetricLinkProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="metric-link">
      <TableRow />
      <IconButton size="small" />
    </span>
  );
});
