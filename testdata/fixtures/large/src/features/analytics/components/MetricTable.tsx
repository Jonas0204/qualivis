import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import type { Metric } from '../types';
import { MetricCard } from './MetricCard';
import { MetricHistory } from './MetricHistory';

type MetricTableProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MetricTable = ({ items, onSelect, loading }: MetricTableProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="metric-table">
      <MetricHistory items={items} />
      {items.map(item => (
        <MetricCard key={item.id} item={item} />
      ))}
      <Button size="small">Delete</Button>
      <Table size="small" />
    </section>
  );
};
