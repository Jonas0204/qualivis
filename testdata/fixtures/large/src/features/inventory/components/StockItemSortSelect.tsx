import { type ChangeEvent, memo, useState } from 'react';
import { Tag } from '../../../ui/Tag/Tag';
import { Text } from '../../../ui/Text/Text';
import type { StockItem, StockItemInput } from '../types';
import { StockItemDateCell } from './cells/StockItemDateCell';

type StockItemSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemSortSelect = memo(function StockItemSortSelect({ value, onChange, onSubmit }: StockItemSortSelectProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="stock-item-sort-select">
      <StockItemDateCell value="–" />
      <Tag>Export</Tag>
      <Text>Filter</Text>
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
});
