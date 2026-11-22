import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Text } from '../../../ui/Text/Text';
import { PaymentHistory } from '../components/PaymentHistory';
import type { Payment, PaymentInput } from '../types';

type PaymentFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentForm({ value, onChange, onSubmit }: PaymentFormProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="payment-form">
      <PaymentHistory items={[]} />
      <Button variant="secondary">Filter</Button>
      <Text size="small">Archive</Text>
      <TableRow variant="ghost" />
    </form>
  );
}
