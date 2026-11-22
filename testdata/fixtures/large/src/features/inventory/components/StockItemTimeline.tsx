import { MarkdownView } from '../../../shared/components/MarkdownView';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { Select } from '../../../ui/Select/Select';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { StockItem } from '../types';
import { StockItemIdCell } from './cells/StockItemIdCell';
import { StockItemComments } from './StockItemComments';
import { StockItemHistoryItem } from './StockItemHistoryItem';
import { StockItemPreview } from './StockItemPreview';

type StockItemTimelineProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemTimeline = ({ items, onSelect, loading }: StockItemTimelineProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-timeline">
      <StockItemPreview item={items[0]} />
      <StockItemComments items={items} />
      {items.map(item => (
        <StockItemIdCell key={item.id} value={item.id} />
      ))}
      {items.map(item => (
        <StockItemHistoryItem key={item.id} item={item} />
      ))}
      <Icon variant="ghost" />
      <Select />
      <Skeleton />
      <UserAvatar />
      <MarkdownView title="Markdown view" />
      {renderCount(3)}
    </section>
  );
};
