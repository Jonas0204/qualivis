import { forwardRef, type ReactNode } from 'react';
import { Stack } from '../Stack/Stack';

type SelectProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Select = forwardRef<HTMLElement, SelectProps>(({ children, variant, size }, ref) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div className="select" ref={ref}>
      <Stack size="small" />
      {renderCount(3)}
      {children}
    </div>
  );
});
