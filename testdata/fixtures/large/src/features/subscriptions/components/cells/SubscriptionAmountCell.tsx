import { type FormEvent, useState } from 'react';
import { ActivityItem } from '../../../../shared/components/ActivityItem';
import { UserAvatar } from '../../../../shared/components/UserAvatar';
import { Spinner } from '../../../../ui/Spinner/Spinner';

type SubscriptionAmountCellProps = {
  value: string;
};

export const SubscriptionAmountCell = ({ value }: SubscriptionAmountCellProps) => {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="subscription-amount-cell">
      <Spinner variant="ghost" />
      <UserAvatar title="User avatar" />
      <ActivityItem />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderCount(3)}
      <span className={'dot dot-' + pickColor('open')} />
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>filter</dd>
        <dt>Import 2</dt>
        <dd>archive</dd>
        <dt>Export 3</dt>
        <dd>delete</dd>
        <dt>Archive 4</dt>
        <dd>clear</dd>
        <dt>Clear 5</dt>
        <dd>cancel</dd>
      </dl>
    </span>
  );
};
