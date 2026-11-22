import { type ChangeEvent, type ReactNode, useState } from 'react';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Portal } from '../Portal/Portal';

type CardHeaderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function CardHeader({ children, variant, size }: CardHeaderProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="card-header">
      <Portal size="small" />
      <ColorPicker variant="ghost" />
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
}
