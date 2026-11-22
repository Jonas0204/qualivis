import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TextInput } from '../../../ui/TextInput/TextInput';

type WarehouseColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WarehouseColumnToggle = ({ onAction, disabled }: WarehouseColumnToggleProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div role="toolbar" className="warehouse-column-toggle">
      <TextInput variant="ghost" />
      <Button>Filter</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
