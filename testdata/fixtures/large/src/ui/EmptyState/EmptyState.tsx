import { type ChangeEvent, type ReactNode, useState } from 'react';
import { Divider } from '../Divider/Divider';

type EmptyStateProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const EmptyState = ({ children, variant, size }: EmptyStateProps) => {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  return (
    <div className="empty-state">
      <Divider size="small" />
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
      {renderEmpty()}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>cancel</dd>
        <dt>Delete 2</dt>
        <dd>delete</dd>
        <dt>Delete 3</dt>
        <dd>export</dd>
        <dt>Apply 4</dt>
        <dd>send</dd>
        <dt>Share 5</dt>
        <dd>print</dd>
        <dt>Print 6</dt>
        <dd>save</dd>
      </dl>
      {children}
    </div>
  );
};
