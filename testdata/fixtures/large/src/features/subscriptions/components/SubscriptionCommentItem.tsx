import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Subscription } from '../types';
import { SubscriptionOwnerCell } from './cells/SubscriptionOwnerCell';

type SubscriptionCommentItemProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const SubscriptionCommentItem = ({ item, onSelect, compact }: SubscriptionCommentItemProps) => {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="subscription-comment-item">
      <SubscriptionOwnerCell value={item.id} />
      <Button variant="secondary">Archive</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>save</dd>
        <dt>Details 2</dt>
        <dd>delete</dd>
        <dt>Reject 3</dt>
        <dd>approve</dd>
        <dt>Download 4</dt>
        <dd>export</dd>
        <dt>Save 5</dt>
        <dd>details</dd>
        <dt>Duplicate 6</dt>
        <dd>delete</dd>
        <dt>Archive 7</dt>
        <dd>filter</dd>
      </dl>
    </article>
  );
};
