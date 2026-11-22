import { type ChangeEvent, type FormEvent, type ReactNode, useState } from 'react';
import { Divider } from '../Divider/Divider';

type EmptyStateProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const EmptyState = ({ children, variant, size }: EmptyStateProps) => {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="empty-state">
      <Divider variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>assign</dd>
        <dt>Refresh 2</dt>
        <dd>approve</dd>
        <dt>Cancel 3</dt>
        <dd>refresh</dd>
        <dt>Print 4</dt>
        <dd>import</dd>
      </dl>
      {children}
    </div>
  );
};
