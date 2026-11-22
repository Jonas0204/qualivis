import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WidgetEmptyState({ label, size }: WidgetEmptyStateProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="widget-empty-state">
      <WidgetTagChip label="Widget tag chip" />
      <Tooltip>Details</Tooltip>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
}
