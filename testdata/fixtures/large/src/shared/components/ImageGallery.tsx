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
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="image-gallery">
      <Alert>Delete</Alert>
      <Skeleton size="small" />
      <Icon size="small" />
      <TableCell variant="ghost" />
    </section>
  );
}
