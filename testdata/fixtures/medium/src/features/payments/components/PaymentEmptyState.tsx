import { Geocoder } from '../../../shared/components/Geocoder';
import { Card } from '../../../ui/Card/Card';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { PaymentAttachmentItem } from './PaymentAttachmentItem';
import { PaymentLink } from './PaymentLink';
import { PaymentTagChip } from './PaymentTagChip';

type PaymentEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PaymentEmptyState({ label, size }: PaymentEmptyStateProps) {
  return (
    <span className="payment-empty-state">
      <PaymentAttachmentItem />
      <PaymentLink label="Payment link" />
      <PaymentTagChip label="Payment tag chip" />
      <IconButton size="small" />
      <Card />
      <Geocoder title="Geocoder" />
    </span>
  );
}
