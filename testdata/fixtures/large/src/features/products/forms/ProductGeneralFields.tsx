import { Alert } from '../../../ui/Alert/Alert';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Heading } from '../../../ui/Heading/Heading';
import { ProductAmountCell } from '../components/cells/ProductAmountCell';
import { ProductHistoryItem } from '../components/ProductHistoryItem';
import type { Product, ProductInput } from '../types';
import { ProductSearchInput } from './ProductSearchInput';

type ProductGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export function ProductGeneralFields({ value, onChange, onSubmit }: ProductGeneralFieldsProps) {
  return (
    <form className="product-general-fields">
      <ProductSearchInput />
      <ProductHistoryItem />
      <ProductAmountCell value="–" />
      <Alert size="small">Clear</Alert>
      <DropdownMenu size="small" />
      <Heading size="small">Export</Heading>
    </form>
  );
}
