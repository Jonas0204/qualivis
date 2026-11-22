import { memo, type ReactNode, useState } from 'react';

type FieldErrorProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const FieldError = memo(function FieldError({ children, variant, size }: FieldErrorProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="field-error">
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
});
