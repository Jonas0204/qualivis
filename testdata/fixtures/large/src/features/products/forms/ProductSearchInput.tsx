import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import { StockItemStatusBadge } from '../../inventory/components/StockItemStatusBadge';
import type { Product, ProductInput } from '../types';

type ProductSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export function ProductSearchInput({ value, onChange, onSubmit }: ProductSearchInputProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="product-search-input">
      <Card variant="ghost" />
      <Text variant="secondary">Clear</Text>
      <StockItemStatusBadge label="Stock item status badge" />
      {renderEmpty()}
    </form>
  );
}
