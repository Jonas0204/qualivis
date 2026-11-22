import { Button } from '../../../ui/Button/Button';
import type { Subscription } from '../types';
import { SubscriptionHistoryItem } from './SubscriptionHistoryItem';
import { SubscriptionSortSelect } from './SubscriptionSortSelect';
import { SubscriptionTooltip } from './SubscriptionTooltip';

type SubscriptionChartPanelProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionChartPanel = ({ item, onSelect, compact }: SubscriptionChartPanelProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="subscription-chart-panel">
      <SubscriptionTooltip label="Subscription tooltip" />
      <SubscriptionSortSelect />
      <SubscriptionHistoryItem item={item} />
      <Button variant="secondary">Apply</Button>
    </article>
  );
};
