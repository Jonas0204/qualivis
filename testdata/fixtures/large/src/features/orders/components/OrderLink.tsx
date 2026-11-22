import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';

type OrderLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function OrderLink({ label, size }: OrderLinkProps) {
  return (
    <span className="order-link">
      <Icon variant="ghost" />
      <Button variant="secondary">Send</Button>
    </span>
  );
}
