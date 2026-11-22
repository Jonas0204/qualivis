import { memo, type ReactNode, useState } from 'react';
import { Portal } from '../Portal/Portal';
import { Toast } from '../Toast/Toast';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

type ToastRegionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ToastRegion = memo(function ToastRegion({ children, variant, size }: ToastRegionProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="toast-region">
      <Toast variant="secondary">Archive</Toast>
      <Portal variant="ghost" />
      <VisuallyHidden />
      {children}
    </div>
  );
});
