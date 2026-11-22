import { Icon } from '../../../ui/Icon/Icon';
import type { Product, ProductInput } from '../types';

type ProductPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export const ProductPicker = ({ value, onChange, onSubmit }: ProductPickerProps) => {
  return (
    <form className="product-picker">
      <Icon />
    </form>
  );
};
