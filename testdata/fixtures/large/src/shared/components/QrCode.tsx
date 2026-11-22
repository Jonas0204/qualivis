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
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="qr-code">
      <Link>Archive</Link>
      <TableCell />
      <Alert variant="secondary">Export</Alert>
      <Stack size="small" />
      <span className="count">{formatCount(1250)}</span>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
});
