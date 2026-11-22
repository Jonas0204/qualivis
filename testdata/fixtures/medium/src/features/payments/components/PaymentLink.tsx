import { Badge } from '../../../ui/Badge/Badge';

type PaymentLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PaymentLink({ label, size }: PaymentLinkProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="payment-link">
      <Badge>Share</Badge>
      <span className="count">{formatCount(1250)}</span>
    </span>
  );
}
