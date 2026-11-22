import { type ChangeEvent, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';

type OrderTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function OrderTooltip({ label, size }: OrderTooltipProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="order-tooltip">
      <Stack size="small" />
      <Heading>Approve</Heading>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
