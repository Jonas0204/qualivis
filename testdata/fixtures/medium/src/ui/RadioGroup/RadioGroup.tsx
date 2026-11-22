import { memo, type ReactNode } from 'react';
import { Radio } from '../Radio/Radio';

type RadioGroupProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const RadioGroup = memo(function RadioGroup({ children, variant, size }: RadioGroupProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="radio-group">
      <Radio />
      {children}
    </div>
  );
});
