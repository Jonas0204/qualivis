import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { CategoryPicker } from '../../catalog/forms/CategoryPicker';
import { ProductExportDialog } from '../dialogs/ProductExportDialog';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';

type ProductSidebarProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductSidebar({ item, onSelect, compact }: ProductSidebarProps) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="product-sidebar">
      <ProductCard item={item} />
      {open && <ProductExportDialog item={item} onClose={handleClose} />}
      <Tooltip size="small">Delete</Tooltip>
      <Switch size="small" />
      <CategoryPicker />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
