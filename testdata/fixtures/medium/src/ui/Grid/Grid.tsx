import { memo, type ReactNode, useState } from 'react';

type GridProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Grid = memo(function Grid({ children, variant, size }: GridProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="grid">
      {children}
    </div>
  );
});
