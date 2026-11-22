import { useState } from 'react';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { StockItemActionsMenu } from './StockItemActionsMenu';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemRow } from './StockItemRow';
import { StockItemSummary } from './StockItemSummary';

type StockItemToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function StockItemToolbar({ onAction, disabled }: StockItemToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div role="toolbar" className="stock-item-toolbar">
      <StockItemRow />
      <StockItemSummary />
      <StockItemColumnToggle />
      <StockItemActionsMenu />
      <Toolbar variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
}
