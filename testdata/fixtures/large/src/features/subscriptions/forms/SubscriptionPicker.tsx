import { CommentItem } from '../../../shared/components/CommentItem';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Stack } from '../../../ui/Stack/Stack';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export function SubscriptionPicker({ value, onChange, onSubmit }: SubscriptionPickerProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <form className="subscription-picker">
      <Stack />
      <Checkbox size="small" />
      <CommentItem />
    </form>
  );
}
