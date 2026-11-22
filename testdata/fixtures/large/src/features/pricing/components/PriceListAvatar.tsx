import { type ChangeEvent, useState } from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';

type PriceListAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PriceListAvatar({ label, size }: PriceListAvatarProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <span className="price-list-avatar">
      <TextInput />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
    </span>
  );
}
