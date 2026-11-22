import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Table } from '../../../ui/Table/Table';
import { ProductImportDialog } from '../dialogs/ProductImportDialog';
import { ProductAdvancedFields } from '../forms/ProductAdvancedFields';
import type { Product } from '../types';

type ProductStatsProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductStats({ item, onSelect, compact }: ProductStatsProps) {
  const [open, setOpen] = useState(false);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="product-stats">
      <ProductAdvancedFields />
      {open && <ProductImportDialog item={item} onClose={handleClose} />}
      <Table />
      <UserAvatar title="User avatar" />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
