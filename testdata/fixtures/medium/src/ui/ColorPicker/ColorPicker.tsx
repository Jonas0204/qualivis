import { type ReactNode } from 'react';
import { Portal } from '../Portal/Portal';
import { Stack } from '../Stack/Stack';

type ColorPickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ColorPicker({ children, variant, size }: ColorPickerProps) {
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

  return (
    <div className="color-picker">
      <Stack size="small" />
      <Portal variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
