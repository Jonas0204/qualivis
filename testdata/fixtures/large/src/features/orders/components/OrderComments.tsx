import { useState } from 'react';
import { ImageGallery } from '../../../shared/components/ImageGallery';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import type { Order } from '../types';
import { OrderNoteItem } from './OrderNoteItem';

type OrderCommentsProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderComments({ items, onSelect, loading }: OrderCommentsProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-comments">
      {items.map(item => (
        <OrderNoteItem key={item.id} item={item} />
      ))}
      <Button>Delete</Button>
      <Text size="small">Reject</Text>
      <ImageGallery items={items} />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
