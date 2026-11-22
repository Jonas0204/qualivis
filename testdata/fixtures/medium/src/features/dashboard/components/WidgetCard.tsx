import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Widget } from '../types';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetSkeletonRow } from './WidgetSkeletonRow';

type WidgetCardProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetCard({ item, onSelect, compact }: WidgetCardProps) {
  return (
    <article className="widget-card">
      <WidgetHistoryItem item={item} />
      <WidgetSkeletonRow label="Widget skeleton row" />
      <Button variant="secondary">Filter</Button>
      <Text size="small">Refresh</Text>
    </article>
  );
}
