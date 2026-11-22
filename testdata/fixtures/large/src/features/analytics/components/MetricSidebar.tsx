import { useEffect, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { DeleteMetricDialog } from '../dialogs/DeleteMetricDialog';
import type { Metric } from '../types';

type MetricSidebarProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricSidebar = ({ item, onSelect, compact }: MetricSidebarProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="metric-sidebar">
      {open && <DeleteMetricDialog item={item} onClose={handleClose} />}
      <IconButton variant="ghost" />
      <Button size="small">Refresh</Button>
      <Avatar size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
