import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { WidgetQuickView } from '../../dashboard/dialogs/WidgetQuickView';
import { MetricAmountCell } from '../components/cells/MetricAmountCell';
import { MetricCommentItem } from '../components/MetricCommentItem';
import type { Metric } from '../types';

type MetricImportDialogProps = {
  item: Metric;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const MetricImportDialog = ({ item, onClose, onConfirm }: MetricImportDialogProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="dialog" className="metric-import-dialog">
      <MetricAmountCell value={item.id} />
      <MetricCommentItem item={item} />
      <Tabs />
      <UserAvatar title="User avatar" />
      <TourStep title="Tour step" />
      {open && <WidgetQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
