import { type FormEvent, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { StockItemAdvancedFields } from '../forms/StockItemAdvancedFields';
import type { StockItem } from '../types';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemAttachments } from './StockItemAttachments';
import { StockItemHistory } from './StockItemHistory';
import { StockItemPreview } from './StockItemPreview';
import { StockItemTooltip } from './StockItemTooltip';

type StockItemOverviewProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemOverview = ({ item, onSelect, compact }: StockItemOverviewProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="stock-item-overview">
      <StockItemHistory items={[item]} />
      <StockItemAttachments items={[item]} />
      <StockItemPreview item={item} />
      <StockItemAdvancedFields />
      <StockItemTooltip label="Stock item tooltip" />
      <StockItemAmountCell value={item.id} />
      <TableRow variant="ghost" />
      <Stack />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
