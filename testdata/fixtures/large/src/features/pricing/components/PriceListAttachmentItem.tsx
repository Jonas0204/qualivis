import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import type { PriceList } from '../types';
import { PriceListHistoryItem } from './PriceListHistoryItem';

type PriceListAttachmentItemProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PriceListAttachmentItem({ item, onSelect, compact }: PriceListAttachmentItemProps) {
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (!item) {
    return null;
  }

  return (
    <article className="price-list-attachment-item">
      <PriceListHistoryItem item={item} />
      <Button variant="secondary">Share</Button>
      <UserAvatar />
      <LoadingOverlay />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
}
