import { useState } from 'react';
import { Geocoder } from '../../../shared/components/Geocoder';
import { Icon } from '../../../ui/Icon/Icon';
import { StockItemHistoryItem } from './StockItemHistoryItem';
import { StockItemStatusBadge } from './StockItemStatusBadge';

type StockItemEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemEmptyState = ({ label, size }: StockItemEmptyStateProps) => {
  const [selected, setSelected] = useState<string | null>(null);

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

  const handleSelect = (id: string) => {
    setSelected(id);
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

  return (
    <span className="stock-item-empty-state">
      <StockItemStatusBadge label="Stock item status badge" />
      <StockItemHistoryItem />
      <Icon variant="ghost" />
      <Geocoder />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
};
