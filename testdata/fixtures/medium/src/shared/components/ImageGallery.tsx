import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Icon } from '../../ui/Icon/Icon';
import { Skeleton } from '../../ui/Skeleton/Skeleton';
import { TableCell } from '../../ui/TableCell/TableCell';

type Option = { id: string; label: string; status?: string };

type ImageGalleryProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ImageGallery({ items, onSelect, loading }: ImageGalleryProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="image-gallery">
      <Alert>Details</Alert>
      <Skeleton />
      <Icon />
      <TableCell size="small" />
    </section>
  );
}
