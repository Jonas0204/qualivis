import { memo, type ReactNode } from 'react';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';

type ToastProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Toast = memo(function Toast({ children, variant, size }: ToastProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="toast">
      <Stack variant="ghost" />
      <TextInput />
      {children}
    </div>
  );
});
