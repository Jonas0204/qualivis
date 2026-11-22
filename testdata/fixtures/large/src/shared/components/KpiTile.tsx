import { useState } from 'react';
import { Text } from '../../ui/Text/Text';
import { MarkdownView } from './MarkdownView';
import { PermissionGate } from './PermissionGate';
import { TrendIndicator } from './TrendIndicator';

type KpiTileProps = {
  title?: string;
  compact?: boolean;
};

export const KpiTile = ({ title, compact }: KpiTileProps) => {
  const [attempts, setAttempts] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="kpi-tile">
      <TrendIndicator title="Trend indicator" />
      <MarkdownView />
      <PermissionGate />
      <Text size="small">Duplicate</Text>
    </div>
  );
};
