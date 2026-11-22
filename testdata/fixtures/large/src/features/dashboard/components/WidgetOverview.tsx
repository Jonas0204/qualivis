import { useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Link } from '../../../ui/Link/Link';
import { Stack } from '../../../ui/Stack/Stack';
import { DeleteWidgetDialog } from '../dialogs/DeleteWidgetDialog';
import { WidgetAdvancedFields } from '../forms/WidgetAdvancedFields';
import type { Widget } from '../types';
import { WidgetPreview } from './WidgetPreview';
import { WidgetTags } from './WidgetTags';

type WidgetOverviewProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetOverview = ({ item, onSelect, compact }: WidgetOverviewProps) => {
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="widget-overview">
      <WidgetPreview item={item} />
      <WidgetTags items={[item]} />
      <WidgetAdvancedFields />
      {open && <DeleteWidgetDialog item={item} onClose={handleClose} />}
      <Stack variant="ghost" />
      <Link variant="secondary">Export</Link>
      <PhoneNumber />
      <PriorityBadge />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
