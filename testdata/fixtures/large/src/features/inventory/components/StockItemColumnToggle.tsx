import { memo } from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { StockItemSortSelect } from './StockItemSortSelect';

type StockItemColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const StockItemColumnToggle = memo(function StockItemColumnToggle({ onAction, disabled }: StockItemColumnToggleProps) {
  return (
    <div role="toolbar" className="stock-item-column-toggle">
      <StockItemSortSelect />
      <KeyValueList variant="ghost" />
    </div>
  );
});
