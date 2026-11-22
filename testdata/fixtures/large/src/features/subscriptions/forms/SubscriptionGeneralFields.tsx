import { type FormEvent, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { SubscriptionCommentItem } from '../components/SubscriptionCommentItem';
import type { Subscription, SubscriptionInput } from '../types';

type SubscriptionGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SubscriptionInput) => void;
};

export function SubscriptionGeneralFields({ value, onChange, onSubmit }: SubscriptionGeneralFieldsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <form className="subscription-general-fields">
      <SubscriptionCommentItem />
      <Skeleton variant="ghost" />
      <Badge>Cancel</Badge>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>cancel</dd>
        <dt>Delete 2</dt>
        <dd>share</dd>
        <dt>Edit 3</dt>
        <dd>clear</dd>
        <dt>Details 4</dt>
        <dd>delete</dd>
        <dt>Delete 5</dt>
        <dd>archive</dd>
        <dt>Refresh 6</dt>
        <dd>import</dd>
        <dt>Duplicate 7</dt>
        <dd>details</dd>
        <dt>Cancel 8</dt>
        <dd>send</dd>
      </dl>
    </form>
  );
}
