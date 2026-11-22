import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { FormField } from '../../../ui/FormField/FormField';
import { ProductPicker } from '../forms/ProductPicker';
import type { Product } from '../types';
import { ProductAttachmentItem } from './ProductAttachmentItem';

type ProductHistoryProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductHistory = ({ items, onSelect, loading }: ProductHistoryProps) => {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="product-history">
      {items.map(item => (
        <ProductAttachmentItem key={item.id} item={item} />
      ))}
      <ProductPicker />
      <Button>Export</Button>
      <FormField variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
};
