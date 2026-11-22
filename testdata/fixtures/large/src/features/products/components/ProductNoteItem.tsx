import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Product } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';

type ProductNoteItemProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductNoteItem({ item, onSelect, compact }: ProductNoteItemProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="product-note-item">
      <ProductDateCell value={item.id} />
      <DropdownMenu size="small" />
    </article>
  );
}
