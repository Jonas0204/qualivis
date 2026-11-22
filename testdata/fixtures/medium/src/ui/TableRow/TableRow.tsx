import { memo, type ReactNode, useEffect, useState } from 'react';
import { Link } from '../Link/Link';
import { TableCell } from '../TableCell/TableCell';
import { TextArea } from '../TextArea/TextArea';

type TableRowProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TableRow = memo(function TableRow({ children, variant, size }: TableRowProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <div className="table-row">
      <TableCell />
      <TextArea variant="ghost" />
      <Link size="small">Clear</Link>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
});
