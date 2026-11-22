import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemAvatar } from '../components/StockItemAvatar';
import { StockItemColumnToggle } from '../components/StockItemColumnToggle';
import { StockItemMetaList } from '../components/StockItemMetaList';
import { StockItemQuickView } from '../dialogs/StockItemQuickView';
import type { StockItem, StockItemInput } from '../types';

type StockItemFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemForm({ value, onChange, onSubmit }: StockItemFormProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="stock-item-form">
      <StockItemMetaList />
      {open && <StockItemQuickView onClose={handleClose} />}
      <StockItemAvatar label="Stock item avatar" />
      <StockItemColumnToggle />
      <IconButton />
      <Stack size="small" />
      <Button size="small">Share</Button>
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
