import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Product } from '../types';
import { ProductHistory } from './ProductHistory';

type ProductActivityPanelProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductActivityPanel = ({ items, onSelect, loading }: ProductActivityPanelProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="product-activity-panel">
      <ProductHistory items={items} />
      <Badge size="small">Save</Badge>
      <TextInput variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
