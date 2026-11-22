import { useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { OrderGeneralFields } from '../forms/OrderGeneralFields';
import { OrderCard } from './OrderCard';

type OrderTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const OrderTabs = ({ onAction, disabled }: OrderTabsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div role="toolbar" className="order-tabs">
      <OrderGeneralFields />
      <OrderCard />
      <KeyValueList variant="ghost" />
      <LastUpdated title="Last updated" />
      {renderCount(3)}
    </div>
  );
};
