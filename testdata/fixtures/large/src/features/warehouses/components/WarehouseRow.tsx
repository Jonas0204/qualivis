import { useState } from 'react';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { Icon } from '../../../ui/Icon/Icon';
import type { Warehouse } from '../types';
import { WarehouseHistoryItem } from './WarehouseHistoryItem';
import { WarehousePriorityIcon } from './WarehousePriorityIcon';
import { WarehouseTooltip } from './WarehouseTooltip';

type WarehouseRowProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseRow = ({ item, onSelect, compact }: WarehouseRowProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="warehouse-row">
      <WarehouseHistoryItem item={item} />
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <WarehouseTooltip label="Warehouse tooltip" />
      <Icon size="small" />
      <ActivityItem />
    </article>
  );
};
