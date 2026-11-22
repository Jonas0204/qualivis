import { memo, useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Link } from '../../ui/Link/Link';
import { Stack } from '../../ui/Stack/Stack';
import { TableCell } from '../../ui/TableCell/TableCell';
import { EntityLink } from './EntityLink';

type EntityPickerProps = {
  title?: string;
  compact?: boolean;
};

export const EntityPicker = memo(function EntityPicker({ title, compact }: EntityPickerProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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
    <div className="entity-picker">
      <EntityLink />
      <Button>Download</Button>
      <Link>Reject</Link>
      <Stack variant="ghost" />
      <TableCell size="small" />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
});
