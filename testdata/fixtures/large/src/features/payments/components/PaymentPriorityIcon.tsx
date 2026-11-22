import { memo, useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentDateCell } from './cells/PaymentDateCell';

type PaymentPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const PaymentPriorityIcon = memo(function PaymentPriorityIcon({ label, size }: PaymentPriorityIconProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="payment-priority-icon">
      <PaymentDateCell value="–" />
      <Icon size="small" />
      <DropdownMenu variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
