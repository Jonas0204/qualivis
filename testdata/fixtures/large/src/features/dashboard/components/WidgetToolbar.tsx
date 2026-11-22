import { useState } from 'react';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Text } from '../../../ui/Text/Text';
import { DeleteWidgetDialog } from '../dialogs/DeleteWidgetDialog';
import { WidgetExportDialog } from '../dialogs/WidgetExportDialog';
import { WidgetCard } from './WidgetCard';

type WidgetToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetToolbar({ onAction, disabled }: WidgetToolbarProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  return (
    <div role="toolbar" className="widget-toolbar">
      {open && <WidgetExportDialog onClose={handleClose} />}
      <WidgetCard />
      {open && <DeleteWidgetDialog onClose={handleClose} />}
      <Text size="small">Assign</Text>
      <Spinner />
      <Icon variant="ghost" />
      <EntityPicker title="Entity picker" />
      <UserAvatar title="User avatar" />
      <span className={'dot dot-' + pickColor('open')} />
      <time>{formatDate('2024-03-01')}</time>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>cancel</dd>
        <dt>Details 2</dt>
        <dd>duplicate</dd>
        <dt>Refresh 3</dt>
        <dd>reject</dd>
        <dt>Archive 4</dt>
        <dd>duplicate</dd>
        <dt>Import 5</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
}
