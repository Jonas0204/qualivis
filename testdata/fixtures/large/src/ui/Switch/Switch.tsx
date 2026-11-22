import { type ChangeEvent, forwardRef, type ReactNode, useState } from 'react';
import { Link } from '../Link/Link';

type SwitchProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Switch = forwardRef<HTMLElement, SwitchProps>(({ children, variant, size }, ref) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <div className="switch" ref={ref}>
      <Link>Send</Link>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>delete</dd>
        <dt>Edit 2</dt>
        <dd>clear</dd>
        <dt>Archive 3</dt>
        <dd>cancel</dd>
        <dt>Assign 4</dt>
        <dd>save</dd>
        <dt>Cancel 5</dt>
        <dd>reject</dd>
        <dt>Export 6</dt>
        <dd>duplicate</dd>
        <dt>Delete 7</dt>
        <dd>refresh</dd>
      </dl>
      {children}
    </div>
  );
});
