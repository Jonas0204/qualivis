import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { PriceListHistoryItem } from '../components/PriceListHistoryItem';
import { PriceListTooltip } from '../components/PriceListTooltip';
import { PriceListPicker } from '../forms/PriceListPicker';
import type { PriceList } from '../types';

type DeletePriceListDialogProps = {
  item: PriceList;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeletePriceListDialog = ({ item, onClose, onConfirm }: DeletePriceListDialogProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-price-list-dialog">
      <PriceListPicker />
      <PriceListHistoryItem item={item} />
      <PriceListTooltip label="Price list tooltip" />
      <Badge variant="secondary">Apply</Badge>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
