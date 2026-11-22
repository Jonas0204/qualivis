import { useState } from 'react';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../ui/Spinner/Spinner';

type EntityLinkProps = {
  title?: string;
  compact?: boolean;
};

export function EntityLink({ title, compact }: EntityLinkProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <div className="entity-link">
      <Button variant="secondary">Clear</Button>
      <Spinner />
      <DropdownMenu size="small" />
      <Avatar />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
