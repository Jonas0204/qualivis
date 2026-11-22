import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import type { Notification } from '../types';
import { NotificationIdCell } from './cells/NotificationIdCell';
import { NotificationSortSelect } from './NotificationSortSelect';
import { NotificationTagChip } from './NotificationTagChip';

type NotificationCommentsProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function NotificationComments({ items, onSelect, loading }: NotificationCommentsProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-comments">
      <NotificationTagChip label="Notification tag chip" />
      {items.map(item => (
        <NotificationIdCell key={item.id} value={item.id} />
      ))}
      <NotificationSortSelect />
      <Button>Import</Button>
      <Heading variant="secondary">Save</Heading>
      {renderEmpty()}
    </section>
  );
}
