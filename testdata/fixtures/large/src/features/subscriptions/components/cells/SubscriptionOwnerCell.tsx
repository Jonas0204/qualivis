import { type ChangeEvent, useState } from 'react';
import { ActivityItem } from '../../../../shared/components/ActivityItem';
import { TrendIndicator } from '../../../../shared/components/TrendIndicator';
import { Button } from '../../../../ui/Button/Button';
import { Text } from '../../../../ui/Text/Text';

type SubscriptionOwnerCellProps = {
  value: string;
};

export function SubscriptionOwnerCell({ value }: SubscriptionOwnerCellProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="subscription-owner-cell">
      <Text variant="secondary">Import</Text>
      <Button variant="secondary">Send</Button>
      <TrendIndicator />
      <ActivityItem title="Activity item" />
      <input value={draft} onChange={handleDraftChange} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
}
