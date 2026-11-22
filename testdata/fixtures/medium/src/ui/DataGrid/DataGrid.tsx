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
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="data-grid">
      <Table />
      <Pagination variant="ghost" />
      <Checkbox />
      <Label size="small">Details</Label>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
});
