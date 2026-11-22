import { forwardRef, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { IconButton } from '../IconButton/IconButton';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';

type PasswordInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(({ children, variant, size }, ref) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="password-input" ref={ref}>
      <TextInput size="small" />
      <IconButton variant="ghost" />
      <Box variant="ghost" />
      <Stack size="small" />
      {children}
    </div>
  );
});
