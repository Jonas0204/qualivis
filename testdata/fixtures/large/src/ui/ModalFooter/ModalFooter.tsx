import { type ReactNode, useState } from 'react';
import { Avatar } from '../Avatar/Avatar';

type ModalFooterProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ModalFooter = ({ children, variant, size }: ModalFooterProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  return (
    <div className="modal-footer">
      <Avatar variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {children}
    </div>
  );
};
