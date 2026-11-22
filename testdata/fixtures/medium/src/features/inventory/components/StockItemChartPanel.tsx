import { ChangeDiff } from '../../../shared/components/ChangeDiff';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { Icon } from '../../../ui/Icon/Icon';
import type { StockItem } from '../types';
import { StockItemLink } from './StockItemLink';
import { StockItemStatusBadge } from './StockItemStatusBadge';

type StockItemChartPanelProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemChartPanel({ item, onSelect, compact }: StockItemChartPanelProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="stock-item-chart-panel">
      <StockItemLink label="Stock item link" />
      <StockItemStatusBadge label="Stock item status badge" />
      <Icon size="small" />
      <ChangeDiff />
      <EntityPicker />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
}
