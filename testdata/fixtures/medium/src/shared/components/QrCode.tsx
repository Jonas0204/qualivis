import { memo, useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Link } from '../../ui/Link/Link';
import { Stack } from '../../ui/Stack/Stack';
import { TableCell } from '../../ui/TableCell/TableCell';

type QrCodeProps = {
  title?: string;
  compact?: boolean;
};

export const QrCode = memo(function QrCode({ title, compact }: QrCodeProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="qr-code">
      <Link size="small">Delete</Link>
      <TableCell variant="ghost" />
      <Alert variant="secondary">Refresh</Alert>
      <Stack size="small" />
      {renderEmpty()}
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>share</dd>
        <dt>Archive 2</dt>
        <dd>cancel</dd>
        <dt>Filter 3</dt>
        <dd>filter</dd>
        <dt>Delete 4</dt>
        <dd>assign</dd>
        <dt>Apply 5</dt>
        <dd>send</dd>
        <dt>Apply 6</dt>
        <dd>apply</dd>
      </dl>
    </div>
  );
});
