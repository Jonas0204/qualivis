import { useState } from 'react';
import { Modal } from '../../ui/Modal/Modal';
import { LastUpdated } from './LastUpdated';
import { WidgetFrame } from './WidgetFrame';

type ChartCardProps = {
  title?: string;
  compact?: boolean;
};

export function ChartCard({ title, compact }: ChartCardProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="chart-card">
      <WidgetFrame />
      <LastUpdated title="Last updated" />
      <Modal variant="ghost" />
    </div>
  );
}
