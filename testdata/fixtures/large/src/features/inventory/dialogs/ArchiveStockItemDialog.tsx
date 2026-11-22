import { DateLabel } from '../../../shared/components/DateLabel';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { StockItemAttachmentItem } from '../components/StockItemAttachmentItem';
import { StockItemSkeletonRow } from '../components/StockItemSkeletonRow';
import type { StockItem } from '../types';

type ArchiveStockItemDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveStockItemDialog({ item, onClose, onConfirm }: ArchiveStockItemDialogProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="dialog" className="archive-stock-item-dialog">
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <StockItemAttachmentItem item={item} />
      <Text size="small">Edit</Text>
      <Table size="small" />
      <DropdownMenu variant="ghost" />
      <DateLabel title="Date label" />
      <PhoneNumber title="Phone number" />
    </div>
  );
}
