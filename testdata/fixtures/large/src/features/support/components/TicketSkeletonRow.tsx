import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';

type TicketSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TicketSkeletonRow = ({ label, size }: TicketSkeletonRowProps) => {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="ticket-skeleton-row">
      <Menu variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>refresh</dd>
        <dt>Clear 2</dt>
        <dd>share</dd>
        <dt>Clear 3</dt>
        <dd>delete</dd>
        <dt>Approve 4</dt>
        <dd>download</dd>
      </dl>
    </span>
  );
};
