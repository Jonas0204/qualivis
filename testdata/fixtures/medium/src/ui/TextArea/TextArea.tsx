import { forwardRef, type ReactNode, useEffect, useState } from 'react';
import { Spinner } from '../Spinner/Spinner';

type TextAreaProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TextArea = forwardRef<HTMLElement, TextAreaProps>(({ children, variant, size }, ref) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="text-area" ref={ref}>
      <Spinner size="small" />
      {children}
    </div>
  );
});
