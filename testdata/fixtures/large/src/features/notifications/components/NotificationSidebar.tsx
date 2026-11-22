import { useState } from 'react';
import { FilterBar } from '../../../shared/components/FilterBar';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { Button } from '../../../ui/Button/Button';
import { NotificationImportDialog } from '../dialogs/NotificationImportDialog';
import type { Notification } from '../types';
import { NotificationDateCell } from './cells/NotificationDateCell';
import { NotificationAvatar } from './NotificationAvatar';
import { NotificationPreview } from './NotificationPreview';
import { NotificationTags } from './NotificationTags';

type NotificationSidebarProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationSidebar({ item, onSelect, compact }: NotificationSidebarProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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
    <article className="notification-sidebar">
      {open && <NotificationImportDialog item={item} onClose={handleClose} />}
      <NotificationPreview item={item} />
      <NotificationTags items={[item]} />
      <NotificationDateCell value={item.id} />
      <NotificationAvatar label="Notification avatar" />
      <Button size="small">Clear</Button>
      <FilterBar />
      <ImportStepUpload />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>duplicate</dd>
        <dt>Duplicate 2</dt>
        <dd>clear</dd>
        <dt>Refresh 3</dt>
        <dd>refresh</dd>
        <dt>Print 4</dt>
        <dd>export</dd>
        <dt>Import 5</dt>
        <dd>share</dd>
        <dt>Share 6</dt>
        <dd>archive</dd>
        <dt>Assign 7</dt>
        <dd>print</dd>
        <dt>Refresh 8</dt>
        <dd>import</dd>
      </dl>
    </article>
  );
}
