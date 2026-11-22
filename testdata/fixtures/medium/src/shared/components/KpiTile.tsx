import { type ChangeEvent, useState } from 'react';
import { Text } from '../../ui/Text/Text';
import { MarkdownView } from './MarkdownView';
import { PermissionGate } from './PermissionGate';
import { TrendIndicator } from './TrendIndicator';

type KpiTileProps = {
  title?: string;
  compact?: boolean;
};

export const KpiTile = ({ title, compact }: KpiTileProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="kpi-tile">
      <TrendIndicator title="Trend indicator" />
      <MarkdownView />
      <PermissionGate />
      <Text variant="secondary">Apply</Text>
    </div>
  );
};
