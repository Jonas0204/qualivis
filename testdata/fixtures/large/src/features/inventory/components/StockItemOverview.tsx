import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { StockItemImportDialog } from '../dialogs/StockItemImportDialog';
import type { StockItem } from '../types';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemSortSelect } from './StockItemSortSelect';

type StockItemOverviewProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemOverview = ({ item, onSelect, compact }: StockItemOverviewProps) => {
  const [open, setOpen] = useState(false);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="stock-item-overview">
      {open && <StockItemImportDialog item={item} onClose={handleClose} />}
      <StockItemColumnToggle />
      <StockItemSortSelect />
      <Checkbox />
      <Button>Assign</Button>
      <UserPicker />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
