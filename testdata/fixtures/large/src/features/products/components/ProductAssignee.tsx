import { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Product } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductPriorityIcon } from './ProductPriorityIcon';

type ProductAssigneeProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductAssignee = ({ item, onSelect, compact }: ProductAssigneeProps) => {
  const [expanded, setExpanded] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <article className="product-assignee">
      <ProductPriorityIcon label="Product priority icon" />
      <ProductDateCell value={item.id} />
      <TableRow />
    </article>
  );
};
