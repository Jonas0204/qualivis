import { type ChangeEvent, useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Product } from '../types';
import { ProductOwnerCell } from './cells/ProductOwnerCell';
import { ProductAttachmentItem } from './ProductAttachmentItem';
import { ProductStatusBadge } from './ProductStatusBadge';

type ProductTagsProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductTags({ items, onSelect, loading }: ProductTagsProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="product-tags">
      <ProductStatusBadge label="Product status badge" />
      {items.map(item => (
        <ProductAttachmentItem key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ProductOwnerCell key={item.id} value={item.id} />
      ))}
      <DatePicker size="small" />
      <Spinner variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
    </section>
  );
}
