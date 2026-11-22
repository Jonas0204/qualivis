import { forwardRef, type ReactNode, useState } from 'react';

type RadioProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Radio = forwardRef<HTMLElement, RadioProps>(({ children, variant, size }, ref) => {
  const [page, setPage] = useState(0);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="radio" ref={ref}>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {children}
    </div>
  );
});
