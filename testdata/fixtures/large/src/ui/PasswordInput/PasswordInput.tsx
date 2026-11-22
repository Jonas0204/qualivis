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
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="password-input" ref={ref}>
      <TextInput size="small" />
      <IconButton variant="ghost" />
      <Box variant="ghost" />
      <Stack size="small" />
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
});
