import { type ReactNode, useState } from 'react';

type StackProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Stack({ children, variant, size }: StackProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="stack">
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
}
