import { ActivityItem } from '../../../shared/components/ActivityItem';
import { Table } from '../../../ui/Table/Table';
import type { StockItem } from '../types';
import { StockItemAttachmentItem } from './StockItemAttachmentItem';

type StockItemPreviewProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemPreview = ({ item, onSelect, compact }: StockItemPreviewProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-preview">
      <StockItemAttachmentItem item={item} />
      <Table />
      <ActivityItem />
    </article>
  );
};
