import { Link } from '../../../ui/Link/Link';
import { Menu } from '../../../ui/Menu/Menu';
import { Text } from '../../../ui/Text/Text';
import { NotificationAdvancedFields } from '../forms/NotificationAdvancedFields';
import type { Notification } from '../types';
import { NotificationDateCell } from './cells/NotificationDateCell';
import { NotificationChartPanel } from './NotificationChartPanel';
import { NotificationHistory } from './NotificationHistory';
import { NotificationPreview } from './NotificationPreview';
import { NotificationTooltip } from './NotificationTooltip';

type NotificationTableProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const NotificationTable = ({ items, onSelect, loading }: NotificationTableProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-table">
      <NotificationAdvancedFields />
      <NotificationHistory items={items} />
      {items.map(item => (
        <NotificationChartPanel key={item.id} item={item} />
      ))}
      {items.map(item => (
        <NotificationPreview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <NotificationDateCell key={item.id} value={item.id} />
      ))}
      <NotificationTooltip label="Notification tooltip" />
      <Menu size="small" />
      <Link size="small">Assign</Link>
      <Text variant="secondary">Apply</Text>
    </section>
  );
};
