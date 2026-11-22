import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { ProductSearchInput } from '../forms/ProductSearchInput';
import type { Product } from '../types';

type ProductAttachmentsProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductAttachments = ({ items, onSelect, loading }: ProductAttachmentsProps) => {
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

  if (loading) {
    return null;
  }

  return (
    <section className="product-attachments">
      <ProductSearchInput />
      <Table />
      <Text variant="secondary">Details</Text>
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
};
