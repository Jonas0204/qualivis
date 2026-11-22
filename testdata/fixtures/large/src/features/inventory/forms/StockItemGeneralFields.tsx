import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Table } from '../../../ui/Table/Table';
import { StockItemAttachmentItem } from '../components/StockItemAttachmentItem';
import { StockItemColumnToggle } from '../components/StockItemColumnToggle';
import { StockItemSortSelect } from '../components/StockItemSortSelect';
import type { StockItem, StockItemInput } from '../types';

type StockItemGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export function StockItemGeneralFields({ value, onChange, onSubmit }: StockItemGeneralFieldsProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <form className="stock-item-general-fields">
      <StockItemColumnToggle />
      <StockItemAttachmentItem />
      <StockItemSortSelect />
      <Table size="small" />
      <DatePicker variant="ghost" />
      <Button>Cancel</Button>
    </form>
  );
}
