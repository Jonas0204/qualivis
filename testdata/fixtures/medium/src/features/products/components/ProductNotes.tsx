import { FormField } from '../../../ui/FormField/FormField';
import { Text } from '../../../ui/Text/Text';
import type { Product } from '../types';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductLink } from './ProductLink';
import { ProductSkeletonRow } from './ProductSkeletonRow';

type ProductNotesProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductNotes({ items, onSelect, loading }: ProductNotesProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="product-notes">
      <ProductSkeletonRow label="Product skeleton row" />
      <ProductLink label="Product link" />
      <ProductDateCell value="–" />
      <Text size="small">Save</Text>
      <FormField variant="ghost" />
    </section>
  );
}
