import { forwardRef, type ReactNode } from 'react';
import { Stack } from '../Stack/Stack';

type SelectProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Select = forwardRef<HTMLElement, SelectProps>(({ children, variant, size }, ref) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="select" ref={ref}>
      <Stack size="small" />
      {renderEmpty()}
      {children}
    </div>
  );
});
