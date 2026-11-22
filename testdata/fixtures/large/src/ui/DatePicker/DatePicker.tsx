import { type ReactNode, useState } from 'react';

type DatePickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function DatePicker({ children, variant, size }: DatePickerProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="date-picker">
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
}
