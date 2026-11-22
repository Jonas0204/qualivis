import { memo } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { StockItemAssignee } from './StockItemAssignee';

type StockItemColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const StockItemColumnToggle = memo(function StockItemColumnToggle({ onAction, disabled }: StockItemColumnToggleProps) {
  return (
    <div role="toolbar" className="stock-item-column-toggle">
      <StockItemAssignee />
      <Tooltip variant="secondary">Approve</Tooltip>
    </div>
  );
});
