import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import type { Payment, PaymentInput } from '../types';

type PaymentSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentSortSelect({ value, onChange, onSubmit }: PaymentSortSelectProps) {
  return (
    <form className="payment-sort-select">
      <Modal />
      <Button>Apply</Button>
    </form>
  );
}
