import { type ChangeEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { OrderNoteItem } from './OrderNoteItem';

type OrderPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function OrderPriorityIcon({ label, size }: OrderPriorityIconProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="order-priority-icon">
      <OrderNoteItem />
      <Icon size="small" />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
}
