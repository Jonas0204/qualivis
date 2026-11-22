import { type ChangeEvent, useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { StockItemPicker } from '../forms/StockItemPicker';
import type { StockItem } from '../types';

type StockItemRowProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemRow = ({ item, onSelect, compact }: StockItemRowProps) => {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <article className="stock-item-row">
      <StockItemPicker />
      <Text>Duplicate</Text>
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
};
