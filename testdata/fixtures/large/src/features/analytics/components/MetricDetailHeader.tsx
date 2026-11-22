import { Stack } from '../../../ui/Stack/Stack';
import type { Metric } from '../types';
import { MetricCard } from './MetricCard';
import { MetricHistory } from './MetricHistory';
import { MetricLink } from './MetricLink';
import { MetricSkeletonRow } from './MetricSkeletonRow';

type MetricDetailHeaderProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricDetailHeader = ({ item, onSelect, compact }: MetricDetailHeaderProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="metric-detail-header">
      <MetricCard item={item} />
      <MetricHistory items={[item]} />
      <MetricSkeletonRow label="Metric skeleton row" />
      <MetricLink label="Metric link" />
      <Stack variant="ghost" />
      {renderCount(3)}
    </article>
  );
};
