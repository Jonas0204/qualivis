import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import type { Product, ProductInput } from '../types';
import { ProductColumnToggle } from './ProductColumnToggle';
import { ProductMetaList } from './ProductMetaList';

type ProductSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductSortSelect = ({ value, onChange, onSubmit }: ProductSortSelectProps) => {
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

  return (
    <form className="product-sort-select">
      <ProductColumnToggle />
      <ProductMetaList />
      <Heading>Refresh</Heading>
      <Button variant="secondary">Details</Button>
      <span className={'dot dot-' + pickColor('open')} />
    </form>
  );
};
