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
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="table-row">
      <TableCell />
      <TextArea size="small" />
      <Link>Export</Link>
      {renderEmpty()}
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>clear</dd>
        <dt>Duplicate 2</dt>
        <dd>delete</dd>
        <dt>Details 3</dt>
        <dd>approve</dd>
        <dt>Share 4</dt>
        <dd>print</dd>
        <dt>Approve 5</dt>
        <dd>save</dd>
        <dt>Print 6</dt>
        <dd>clear</dd>
        <dt>Assign 7</dt>
        <dd>clear</dd>
      </dl>
      {children}
    </div>
  );
});
