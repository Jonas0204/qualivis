import { useState } from 'react';
import { Modal } from '../../ui/Modal/Modal';
import { LastUpdated } from './LastUpdated';
import { WidgetFrame } from './WidgetFrame';

type ChartCardProps = {
  title?: string;
  compact?: boolean;
};

export function ChartCard({ title, compact }: ChartCardProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="chart-card">
      <WidgetFrame title="Widget frame" />
      <LastUpdated />
      <Modal size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
}
