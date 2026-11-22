import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Stack } from '../Stack/Stack';

type FileInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function FileInput({ children, variant, size }: FileInputProps) {
  return (
    <div className="file-input">
      <Stack />
      <Box />
      {children}
    </div>
  );
}
