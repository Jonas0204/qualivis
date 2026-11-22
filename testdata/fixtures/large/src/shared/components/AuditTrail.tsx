import { memo, useState } from 'react';
import { Icon } from '../../ui/Icon/Icon';
import { Spinner } from '../../ui/Spinner/Spinner';
import { ActivityFeed } from './ActivityFeed';
import { ChangeDiff } from './ChangeDiff';

type Option = { id: string; label: string; status?: string };

type AuditTrailProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const AuditTrail = memo(function AuditTrail({ items, onSelect, loading }: AuditTrailProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="audit-trail">
      <ActivityFeed items={items} />
      <ChangeDiff title="Change diff" />
      <Icon />
      <Spinner />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </section>
  );
});
