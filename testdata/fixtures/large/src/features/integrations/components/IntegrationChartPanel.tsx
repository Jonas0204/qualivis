import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { Integration } from '../types';
import { IntegrationStatusBadge } from './IntegrationStatusBadge';

type IntegrationChartPanelProps = {
  item: Integration;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const IntegrationChartPanel = ({ item, onSelect, compact }: IntegrationChartPanelProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="integration-chart-panel">
      <IntegrationStatusBadge label="Integration status badge" />
      <IconButton size="small" />
      <StatusBadge title="Status badge" />
      <HelpTooltip />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
};
