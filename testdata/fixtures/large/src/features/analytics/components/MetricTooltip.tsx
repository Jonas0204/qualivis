import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { MetricPicker } from '../forms/MetricPicker';

type MetricTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MetricTooltip = ({ label, size }: MetricTooltipProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="metric-tooltip">
      <MetricPicker />
      <Button>Duplicate</Button>
      <Card size="small" />
    </span>
  );
};
