import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Product } from '../types';
import { ProductEmptyState } from './ProductEmptyState';
import { ProductSummary } from './ProductSummary';

type ProductTableProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductTable = ({ items, onSelect, loading }: ProductTableProps) => {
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

  if (loading) {
    return null;
  }

  return (
    <section className="product-table">
      <ProductSummary item={items[0]} />
      <ProductEmptyState label="Product empty state" />
      <TableCell />
    </section>
  );
};
