import { type ChangeEvent, useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { NotificationPicker } from '../forms/NotificationPicker';
import type { Notification } from '../types';
import { NotificationSortSelect } from './NotificationSortSelect';
import { NotificationStatusBadge } from './NotificationStatusBadge';

type NotificationSummaryProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationSummary({ item, onSelect, compact }: NotificationSummaryProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="notification-summary">
      <NotificationSortSelect />
      <NotificationStatusBadge label="Notification status badge" />
      <NotificationPicker />
      <Badge variant="secondary">Save</Badge>
      <Icon size="small" />
      <Button variant="secondary">Details</Button>
      <button type="button" onClick={handleOpen}>Open</button>
      <time>{formatDate('2024-03-01')}</time>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>save</dd>
        <dt>Archive 2</dt>
        <dd>filter</dd>
        <dt>Download 3</dt>
        <dd>edit</dd>
        <dt>Reject 4</dt>
        <dd>duplicate</dd>
        <dt>Details 5</dt>
        <dd>print</dd>
        <dt>Clear 6</dt>
        <dd>reject</dd>
        <dt>Details 7</dt>
        <dd>reject</dd>
        <dt>Duplicate 8</dt>
        <dd>send</dd>
        <dt>Filter 9</dt>
        <dd>edit</dd>
        <dt>Refresh 10</dt>
        <dd>refresh</dd>
        <dt>Edit 11</dt>
        <dd>delete</dd>
        <dt>Duplicate 12</dt>
        <dd>duplicate</dd>
        <dt>Filter 13</dt>
        <dd>send</dd>
        <dt>Download 14</dt>
        <dd>details</dd>
        <dt>Duplicate 15</dt>
        <dd>reject</dd>
        <dt>Save 16</dt>
        <dd>reject</dd>
        <dt>Approve 17</dt>
        <dd>refresh</dd>
        <dt>Assign 18</dt>
        <dd>download</dd>
        <dt>Edit 19</dt>
        <dd>details</dd>
        <dt>Download 20</dt>
        <dd>archive</dd>
        <dt>Filter 21</dt>
        <dd>edit</dd>
        <dt>Apply 22</dt>
        <dd>edit</dd>
        <dt>Send 23</dt>
        <dd>import</dd>
        <dt>Clear 24</dt>
        <dd>send</dd>
      </dl>
    </article>
  );
}
