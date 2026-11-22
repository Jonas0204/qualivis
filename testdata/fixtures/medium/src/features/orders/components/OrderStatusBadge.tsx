import { type ChangeEvent, useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';

type OrderStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function OrderStatusBadge({ label, size }: OrderStatusBadgeProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="order-status-badge">
      <TableCell size="small" />
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
