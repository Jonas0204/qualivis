import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Text } from '../../../ui/Text/Text';
import type { Notification } from '../types';
import { NotificationDateCell } from './cells/NotificationDateCell';
import { NotificationSortSelect } from './NotificationSortSelect';

type NotificationChartPanelProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationChartPanel({ item, onSelect, compact }: NotificationChartPanelProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-chart-panel">
      <NotificationSortSelect />
      <NotificationDateCell value={item.id} />
      <Pagination />
      <Text variant="secondary">Edit</Text>
      <EmptyState variant="ghost" />
    </article>
  );
}
