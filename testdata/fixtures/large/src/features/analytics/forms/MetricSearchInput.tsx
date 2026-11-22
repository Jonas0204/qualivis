import { Button } from '../../../ui/Button/Button';
import { MetricSkeletonRow } from '../components/MetricSkeletonRow';
import type { Metric, MetricInput } from '../types';

type MetricSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export function MetricSearchInput({ value, onChange, onSubmit }: MetricSearchInputProps) {
  return (
    <form className="metric-search-input">
      <MetricSkeletonRow label="Metric skeleton row" />
      <Button variant="secondary">Archive</Button>
    </form>
  );
}
