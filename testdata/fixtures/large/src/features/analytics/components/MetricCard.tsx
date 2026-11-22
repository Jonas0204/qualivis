import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { FormField } from '../../../ui/FormField/FormField';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { MetricPicker } from '../forms/MetricPicker';
import type { Metric } from '../types';
import { MetricLink } from './MetricLink';
import { MetricSkeletonRow } from './MetricSkeletonRow';

type MetricCardProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricCard({ item, onSelect, compact }: MetricCardProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <article className="metric-card">
      <MetricSkeletonRow label="Metric skeleton row" />
      <MetricLink label="Metric link" />
      <MetricPicker />
      <Tooltip size="small">Assign</Tooltip>
      <FormField variant="ghost" />
      <PriorityBadge title="Priority badge" />
    </article>
  );
}
