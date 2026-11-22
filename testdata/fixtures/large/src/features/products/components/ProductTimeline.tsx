import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { Modal } from '../../../ui/Modal/Modal';
import { PriceListPicker } from '../../pricing/forms/PriceListPicker';
import { ProductImportDialog } from '../dialogs/ProductImportDialog';
import { ProductGeneralFields } from '../forms/ProductGeneralFields';
import type { Product } from '../types';
import { ProductChartPanel } from './ProductChartPanel';
import { ProductSummary } from './ProductSummary';
import { ProductTagChip } from './ProductTagChip';

type ProductTimelineProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductTimeline({ items, onSelect, loading }: ProductTimelineProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="product-timeline">
      <ProductSummary item={items[0]} />
      {items.map(item => (
        <ProductChartPanel key={item.id} item={item} />
      ))}
      <ProductGeneralFields />
      {open && <ProductImportDialog item={items[0]} onClose={handleClose} />}
      <ProductTagChip label="Product tag chip" />
      <Modal size="small" />
      <CountrySelect title="Country select" />
      <PriceListPicker />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
