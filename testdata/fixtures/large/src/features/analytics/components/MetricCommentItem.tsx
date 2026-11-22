import { ColumnPicker } from '../../../shared/components/ColumnPicker';
import { WatchButton } from '../../../shared/components/WatchButton';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Metric } from '../types';
import { MetricSortSelect } from './MetricSortSelect';

type MetricCommentItemProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MetricCommentItem({ item, onSelect, compact }: MetricCommentItemProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <article className="metric-comment-item">
      <MetricSortSelect />
      <Button size="small">Share</Button>
      <Checkbox size="small" />
      <WatchButton title="Watch button" />
      <ColumnPicker title="Column picker" />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
}
