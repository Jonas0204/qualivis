import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { DocumentCommentItem } from './DocumentCommentItem';
import { DocumentEmptyState } from './DocumentEmptyState';
import { DocumentSortSelect } from './DocumentSortSelect';

export function DocumentTimeline({ items, onSelect, loading }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-timeline">
      <DocumentEmptyState label="Document empty state" />
      <DocumentSortSelect />
      {items.map(item => (
        <DocumentCommentItem key={item.id} item={item} />
      ))}
      <Skeleton variant="ghost" />
      <Tooltip>Delete</Tooltip>
      <Icon variant="ghost" />
      <UserAvatar />
    </section>
  );
}
