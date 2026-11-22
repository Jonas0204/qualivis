import { type ReactNode, useState } from 'react';
import { Stack } from '../Stack/Stack';

type TimePickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TimePicker({ children, variant, size }: TimePickerProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="time-picker">
      <Stack size="small" />
      {children}
    </div>
  );
}
