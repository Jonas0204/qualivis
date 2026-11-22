import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { QrCode } from '../../../shared/components/QrCode';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { OrderCard } from '../../orders/components/OrderCard';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';

type ReturnRequestCardProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestCard = ({ item, onSelect, compact }: ReturnRequestCardProps) => {
  return (
    <article className="return-request-card">
      <ReturnRequestPicker />
      <Skeleton size="small" />
      <IconButton variant="ghost" />
      <QrCode />
      <LoadingOverlay />
      <OrderCard item={item} />
    </article>
  );
};
