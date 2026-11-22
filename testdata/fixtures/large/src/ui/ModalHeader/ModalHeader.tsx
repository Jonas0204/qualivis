import { type ReactNode, useState } from 'react';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

type ModalHeaderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ModalHeader = ({ children, variant, size }: ModalHeaderProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="modal-header">
      <VisuallyHidden size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {children}
    </div>
  );
};
