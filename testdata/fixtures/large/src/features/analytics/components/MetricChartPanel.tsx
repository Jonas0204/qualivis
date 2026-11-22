import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import ReportPreview from '../../reports/components/ReportPreview';
import type { Metric } from '../types';
import { MetricOwnerCell } from './cells/MetricOwnerCell';
import { MetricHistoryItem } from './MetricHistoryItem';

type MetricChartPanelProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricChartPanel = ({ item, onSelect, compact }: MetricChartPanelProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="metric-chart-panel">
      <MetricHistoryItem item={item} />
      <MetricOwnerCell value={item.id} />
      <Button size="small">Reject</Button>
      <Badge size="small">Delete</Badge>
      <StatCard />
      <ReportPreview item={item} />
    </article>
  );
};
