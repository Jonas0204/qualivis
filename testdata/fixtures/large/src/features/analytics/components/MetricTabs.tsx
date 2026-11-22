import { useEffect, useState } from 'react';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { Text } from '../../../ui/Text/Text';
import { WidgetQuickView } from '../../dashboard/dialogs/WidgetQuickView';
import { MetricExportDialog } from '../dialogs/MetricExportDialog';
import { MetricComments } from './MetricComments';
import { MetricNoteItem } from './MetricNoteItem';

type MetricTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MetricTabs({ onAction, disabled }: MetricTabsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="metric-tabs">
      {open && <MetricExportDialog onClose={handleClose} />}
      <MetricComments items={[]} />
      <MetricNoteItem />
      <Text size="small">Delete</Text>
      <ActivityItem title="Activity item" />
      {open && <WidgetQuickView onClose={handleClose} />}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
