import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Table } from '../../../ui/Table/Table';

type WarehousePriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WarehousePriorityIcon({ label, size }: WarehousePriorityIconProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="warehouse-priority-icon">
      <Table />
      <IconButton />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}
