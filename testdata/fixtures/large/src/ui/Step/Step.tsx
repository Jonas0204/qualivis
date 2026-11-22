import { type ReactNode, useEffect, useState } from 'react';
import { Inline } from '../Inline/Inline';

type StepProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Step({ children, variant, size }: StepProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="step">
      <Inline variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
}
