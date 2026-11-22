import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Modal } from '../../../ui/Modal/Modal';
import { ProductPicker } from '../forms/ProductPicker';
import { ProductSearchInput } from '../forms/ProductSearchInput';
import { ProductCard } from './ProductCard';
import { ProductMetaList } from './ProductMetaList';

type ProductBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ProductBulkActions = ({ onAction, disabled }: ProductBulkActionsProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="product-bulk-actions">
      <ProductCard />
      <ProductMetaList />
      <ProductSearchInput />
      <ProductPicker />
      <Modal />
      <DateLabel title="Date label" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
