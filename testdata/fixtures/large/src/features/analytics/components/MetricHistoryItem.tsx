import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Metric } from '../types';

type MetricHistoryItemProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricHistoryItem({ item, onSelect, compact }: MetricHistoryItemProps) {
  const [sort, setSort] = useState('name');

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="metric-history-item">
      <Tooltip size="small">Details</Tooltip>
      <TagList items={[item]} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
}
