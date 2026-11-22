import { type ReactNode } from 'react';

type DatePickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function DatePicker({ children, variant, size }: DatePickerProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="date-picker">
      {children}
    </div>
  );
}
