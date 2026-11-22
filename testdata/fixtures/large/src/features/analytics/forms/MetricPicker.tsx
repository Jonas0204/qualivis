import { NotesPanel } from '../../../shared/components/NotesPanel';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import type { Metric, MetricInput } from '../types';

type MetricPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export function MetricPicker({ value, onChange, onSubmit }: MetricPickerProps) {
  return (
    <form className="metric-picker">
      <Button size="small">Download</Button>
      <DatePicker size="small" />
      <NotesPanel title="Notes panel" />
      <TrendIndicator title="Trend indicator" />
    </form>
  );
}
