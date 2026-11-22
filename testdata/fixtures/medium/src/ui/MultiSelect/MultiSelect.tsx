import { memo, type ReactNode, useState } from 'react';
import { Chip } from '../Chip/Chip';
import { Combobox } from '../Combobox/Combobox';

type MultiSelectProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const MultiSelect = memo(function MultiSelect({ children, variant, size }: MultiSelectProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="multi-select">
      <Combobox />
      <Chip size="small">Import</Chip>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {children}
    </div>
  );
});
