import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Product } from '../types';

type ProductAttachmentItemProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ProductAttachmentItem = memo(function ProductAttachmentItem({ item, onSelect, compact }: ProductAttachmentItemProps) {
  const [open, setOpen] = useState(false);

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

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="product-attachment-item">
      <Button size="small">Send</Button>
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
});
