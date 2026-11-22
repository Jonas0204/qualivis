import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentOwnerCell } from './cells/PaymentOwnerCell';

type PaymentTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PaymentTagChip = ({ label, size }: PaymentTagChipProps) => {
  return (
    <span className="payment-tag-chip">
      <PaymentOwnerCell value="–" />
      <Button size="small">Duplicate</Button>
      <Icon />
    </span>
  );
};
