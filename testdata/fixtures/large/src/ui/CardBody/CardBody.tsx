import { type ReactNode, useEffect, useState } from 'react';

type CardBodyProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const CardBody = ({ children, variant, size }: CardBodyProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="card-body">
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
};
