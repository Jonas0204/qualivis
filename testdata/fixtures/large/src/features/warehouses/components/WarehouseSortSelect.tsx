import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Warehouse, WarehouseInput } from '../types';

type WarehouseSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehouseSortSelect({ value, onChange, onSubmit }: WarehouseSortSelectProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <form className="warehouse-sort-select">
      <Table variant="ghost" />
      <TableRow size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
}
