import { type ChangeEvent, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Member } from '../types';

type MemberCommentItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberCommentItem({ item, onSelect, compact }: MemberCommentItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleReset = () => {
    setQuery('');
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <article className="member-comment-item">
      <Stack size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleReset}>Reset</button>
      <input value={draft} onChange={handleDraftChange} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>cancel</dd>
        <dt>Details 2</dt>
        <dd>refresh</dd>
        <dt>Send 3</dt>
        <dd>approve</dd>
        <dt>Export 4</dt>
        <dd>share</dd>
        <dt>Duplicate 5</dt>
        <dd>clear</dd>
        <dt>Edit 6</dt>
        <dd>reject</dd>
        <dt>Edit 7</dt>
        <dd>filter</dd>
        <dt>Refresh 8</dt>
        <dd>reject</dd>
        <dt>Download 9</dt>
        <dd>assign</dd>
        <dt>Refresh 10</dt>
        <dd>apply</dd>
        <dt>Export 11</dt>
        <dd>delete</dd>
        <dt>Assign 12</dt>
        <dd>archive</dd>
        <dt>Print 13</dt>
        <dd>import</dd>
        <dt>Reject 14</dt>
        <dd>assign</dd>
        <dt>Cancel 15</dt>
        <dd>send</dd>
        <dt>Details 16</dt>
        <dd>approve</dd>
        <dt>Download 17</dt>
        <dd>archive</dd>
        <dt>Delete 18</dt>
        <dd>duplicate</dd>
      </dl>
    </article>
  );
}
