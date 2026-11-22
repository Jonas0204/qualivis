import { type ReactNode, useState } from 'react';

type TableCellProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TableCell = ({ children, variant, size }: TableCellProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div className="table-cell">
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      {renderEmpty()}
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>export</dd>
        <dt>Edit 2</dt>
        <dd>edit</dd>
        <dt>Export 3</dt>
        <dd>share</dd>
        <dt>Import 4</dt>
        <dd>print</dd>
        <dt>Print 5</dt>
        <dd>apply</dd>
        <dt>Delete 6</dt>
        <dd>assign</dd>
        <dt>Approve 7</dt>
        <dd>apply</dd>
      </dl>
      {children}
    </div>
  );
};
