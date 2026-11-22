import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { WidgetIdCell } from './cells/WidgetIdCell';
import { WidgetAttachments } from './WidgetAttachments';
import { WidgetEmptyState } from './WidgetEmptyState';
import { WidgetSortSelect } from './WidgetSortSelect';
import { WidgetTags } from './WidgetTags';

type WidgetBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetBulkActions({ onAction, disabled }: WidgetBulkActionsProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div role="toolbar" className="widget-bulk-actions">
      <WidgetAttachments items={[]} />
      <WidgetTags items={[]} />
      <WidgetEmptyState label="Widget empty state" />
      <WidgetSortSelect />
      <WidgetIdCell value="–" />
      <Button variant="secondary">Clear</Button>
      <Icon size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
