import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { StockItemAmountCell } from './cells/StockItemAmountCell';

type StockItemTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemTagChip({ label, size }: StockItemTagChipProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="stock-item-tag-chip">
      <StockItemAmountCell value="–" />
      <Avatar variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </span>
  );
}
