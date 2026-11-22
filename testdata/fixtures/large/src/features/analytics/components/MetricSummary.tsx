import { TagEditor } from '../../../shared/components/TagEditor';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Text } from '../../../ui/Text/Text';
import type { Metric } from '../types';
import { MetricHistoryItem } from './MetricHistoryItem';
import { MetricNoteItem } from './MetricNoteItem';

type MetricSummaryProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricSummary({ item, onSelect, compact }: MetricSummaryProps) {
  return (
    <article className="metric-summary">
      <MetricHistoryItem item={item} />
      <MetricNoteItem item={item} />
      <Text variant="secondary">Share</Text>
      <Avatar />
      <TagEditor title="Tag editor" />
    </article>
  );
}
