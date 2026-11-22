import { Button } from '../../../ui/Button/Button';

type PaymentTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PaymentTagChip = ({ label, size }: PaymentTagChipProps) => {
  return (
    <span className="payment-tag-chip">
      <Button>Download</Button>
    </span>
  );
};
