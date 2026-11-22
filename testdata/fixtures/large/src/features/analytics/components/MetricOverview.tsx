import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { MetricGeneralFields } from '../forms/MetricGeneralFields';
import type { Metric } from '../types';
import { MetricAttachments } from './MetricAttachments';
import { MetricCard } from './MetricCard';
import { MetricColumnToggle } from './MetricColumnToggle';
import { MetricCommentItem } from './MetricCommentItem';
import { MetricNotes } from './MetricNotes';

type MetricOverviewProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricOverview({ item, onSelect, compact }: MetricOverviewProps) {
  return (
    <article className="metric-overview">
      <MetricAttachments items={[item]} />
      <MetricGeneralFields />
      <MetricNotes items={[item]} />
      <MetricCard item={item} />
      <MetricCommentItem item={item} />
      <MetricColumnToggle />
      <TableCell />
      <TextInput />
      <Button variant="secondary">Print</Button>
      <LoadingOverlay title="Loading overlay" />
    </article>
  );
}
