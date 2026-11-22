import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { ProductChartPanel } from '../components/ProductChartPanel';
import { ProductImportDialog } from '../dialogs/ProductImportDialog';
import type { Product, ProductInput } from '../types';

type ProductFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductForm = ({ value, onChange, onSubmit }: ProductFormProps) => {
  const [open, setOpen] = useState(false);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="product-form">
      <ProductChartPanel />
      {open && <ProductImportDialog onClose={handleClose} />}
      <DropdownMenu variant="ghost" />
      <Toolbar size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
