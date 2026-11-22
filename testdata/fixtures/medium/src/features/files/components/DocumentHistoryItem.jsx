import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';

export function DocumentHistoryItem({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleOpen = () => {
    setOpen(true);
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const pickColor = (status) => {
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

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  if (!item) {
    return null;
  }

  return (
    <article className="document-history-item">
      <EmptyState variant="ghost" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>print</dd>
        <dt>Assign 2</dt>
        <dd>print</dd>
        <dt>Duplicate 3</dt>
        <dd>print</dd>
        <dt>Duplicate 4</dt>
        <dd>clear</dd>
        <dt>Reject 5</dt>
        <dd>save</dd>
        <dt>Details 6</dt>
        <dd>import</dd>
        <dt>Send 7</dt>
        <dd>delete</dd>
        <dt>Send 8</dt>
        <dd>reject</dd>
        <dt>Download 9</dt>
        <dd>refresh</dd>
        <dt>Print 10</dt>
        <dd>edit</dd>
        <dt>Assign 11</dt>
        <dd>save</dd>
        <dt>Reject 12</dt>
        <dd>assign</dd>
        <dt>Details 13</dt>
        <dd>export</dd>
        <dt>Duplicate 14</dt>
        <dd>cancel</dd>
        <dt>Details 15</dt>
        <dd>reject</dd>
        <dt>Cancel 16</dt>
        <dd>approve</dd>
        <dt>Assign 17</dt>
        <dd>filter</dd>
        <dt>Apply 18</dt>
        <dd>refresh</dd>
        <dt>Cancel 19</dt>
        <dd>edit</dd>
        <dt>Edit 20</dt>
        <dd>duplicate</dd>
        <dt>Export 21</dt>
        <dd>apply</dd>
        <dt>Send 22</dt>
        <dd>delete</dd>
        <dt>Filter 23</dt>
        <dd>import</dd>
        <dt>Export 24</dt>
        <dd>edit</dd>
        <dt>Filter 25</dt>
        <dd>cancel</dd>
        <dt>Share 26</dt>
        <dd>filter</dd>
      </dl>
    </article>
  );
}
