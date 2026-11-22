import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ProductAssignee } from '../components/ProductAssignee';
import { ProductRow } from '../components/ProductRow';
import { ProductTagChip } from '../components/ProductTagChip';
import { ArchiveProductDialog } from '../dialogs/ArchiveProductDialog';
import { DeleteProductDialog } from '../dialogs/DeleteProductDialog';
import type { Product, ProductInput } from '../types';

type ProductFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export function ProductForm({ value, onChange, onSubmit }: ProductFormProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  return (
    <form className="product-form">
      {open && <ArchiveProductDialog onClose={handleClose} />}
      {open && <DeleteProductDialog onClose={handleClose} />}
      <ProductAssignee />
      <ProductRow />
      <ProductTagChip label="Product tag chip" />
      <Badge variant="secondary">Share</Badge>
      <Tooltip variant="secondary">Edit</Tooltip>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
