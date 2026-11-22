import { useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { StockItemQuickView } from '../../inventory/dialogs/StockItemQuickView';
import type { Product, ProductInput } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductMetaList } from './ProductMetaList';
import { ProductNotes } from './ProductNotes';

type ProductFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductFilters = ({ value, onChange, onSubmit }: ProductFiltersProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="product-filters">
      <ProductMetaList />
      <ProductNotes items={[]} />
      <ProductDateCell value="–" />
      <StatCard />
      {open && <StockItemQuickView onClose={handleClose} />}
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
