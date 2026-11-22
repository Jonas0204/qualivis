import { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import type { Subscription } from '../types';
import { SubscriptionDateCell } from './cells/SubscriptionDateCell';
import { SubscriptionActionsMenu } from './SubscriptionActionsMenu';

type SubscriptionAssigneeProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SubscriptionAssignee({ item, onSelect, compact }: SubscriptionAssigneeProps) {
  const [page, setPage] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="subscription-assignee">
      <SubscriptionActionsMenu />
      <SubscriptionDateCell value={item.id} />
      <Card variant="ghost" />
      <Avatar variant="ghost" />
      <Button variant="secondary">Delete</Button>
      <EmptySearch title="Empty search" />
      {renderCount(3)}
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>import</dd>
        <dt>Refresh 2</dt>
        <dd>duplicate</dd>
        <dt>Download 3</dt>
        <dd>save</dd>
        <dt>Cancel 4</dt>
        <dd>save</dd>
        <dt>Edit 5</dt>
        <dd>delete</dd>
        <dt>Edit 6</dt>
        <dd>delete</dd>
      </dl>
    </article>
  );
}
