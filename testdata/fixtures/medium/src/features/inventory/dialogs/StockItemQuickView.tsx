import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { Text } from '../../../ui/Text/Text';
import { StockItemDateCell } from '../components/cells/StockItemDateCell';
import { StockItemColumnToggle } from '../components/StockItemColumnToggle';
import type { StockItem } from '../types';

type StockItemQuickViewProps = {
  item: StockItem;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const StockItemQuickView = ({ item, onClose, onConfirm }: StockItemQuickViewProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div role="dialog" className="stock-item-quick-view">
      <StockItemColumnToggle />
      <StockItemDateCell value={item.id} />
      <Inline variant="ghost" />
      <Text size="small">Send</Text>
    </div>
  );
};
