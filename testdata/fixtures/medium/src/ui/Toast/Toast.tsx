import { memo, type ReactNode, useState } from 'react';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';

type ToastProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Toast = memo(function Toast({ children, variant, size }: ToastProps) {
  const [sort, setSort] = useState('name');

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="toast">
      <Stack />
      <TextInput size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {children}
    </div>
  );
});
