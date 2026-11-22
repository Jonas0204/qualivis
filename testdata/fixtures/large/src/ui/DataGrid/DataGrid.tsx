import { memo, type ReactNode, useState } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { Label } from '../Label/Label';
import { Pagination } from '../Pagination/Pagination';
import { Table } from '../Table/Table';

type DataGridProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const DataGrid = memo(function DataGrid({ children, variant, size }: DataGridProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="data-grid">
      <Table variant="ghost" />
      <Pagination />
      <Checkbox variant="ghost" />
      <Label>Duplicate</Label>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
});
