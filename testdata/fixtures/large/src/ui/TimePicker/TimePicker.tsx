import { type ReactNode } from 'react';
import { Stack } from '../Stack/Stack';

type TimePickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TimePicker({ children, variant, size }: TimePickerProps) {
  return (
    <div className="time-picker">
      <Stack />
      {children}
    </div>
  );
}
