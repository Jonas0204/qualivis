import { type ChangeEvent, useEffect, useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import type { Review, ReviewInput } from '../types';

type ReviewSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReviewInput) => void;
};

export const ReviewSearchInput = ({ value, onChange, onSubmit }: ReviewSearchInputProps) => {
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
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
    <form className="review-search-input">
      <DatePicker variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className={'dot dot-' + pickColor('open')} />
      {renderCount(3)}
      <input value={draft} onChange={handleDraftChange} />
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>cancel</dd>
        <dt>Send 2</dt>
        <dd>download</dd>
        <dt>Delete 3</dt>
        <dd>clear</dd>
        <dt>Approve 4</dt>
        <dd>apply</dd>
      </dl>
    </form>
  );
};
