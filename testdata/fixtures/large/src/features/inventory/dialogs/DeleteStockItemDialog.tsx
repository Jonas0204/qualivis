import { useState } from 'react';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Inline } from '../../../ui/Inline/Inline';
import { StockItemAttachmentItem } from '../components/StockItemAttachmentItem';
import type { StockItem } from '../types';

type DeleteStockItemDialogProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteStockItemDialog({ item, onClose, onConfirm }: DeleteStockItemDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="dialog" className="delete-stock-item-dialog">
      <StockItemAttachmentItem item={item} />
      <Inline variant="ghost" />
      <TeamPicker title="Team picker" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
}
