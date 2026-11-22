import { memo } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { MetricAmountCell } from './cells/MetricAmountCell';

type MetricAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MetricAvatar = memo(function MetricAvatar({ label, size }: MetricAvatarProps) {
  return (
    <span className="metric-avatar">
      <MetricAmountCell value="–" />
      <Button size="small">Assign</Button>
      <Link>Clear</Link>
    </span>
  );
});
