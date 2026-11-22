import { Heading } from '../../../ui/Heading/Heading';
import { MetricPicker } from '../forms/MetricPicker';
import type { Metric } from '../types';

type MetricNoteItemProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricNoteItem({ item, onSelect, compact }: MetricNoteItemProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="metric-note-item">
      <MetricPicker />
      <Heading size="small">Clear</Heading>
    </article>
  );
}
