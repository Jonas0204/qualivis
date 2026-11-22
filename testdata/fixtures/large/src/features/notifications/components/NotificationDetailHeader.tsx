import { type ChangeEvent, useState } from 'react';
import { MapView } from '../../../shared/components/MapView';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import type { Notification } from '../types';
import { NotificationAttachments } from './NotificationAttachments';
import { NotificationHistory } from './NotificationHistory';
import { NotificationPreview } from './NotificationPreview';
import { NotificationTags } from './NotificationTags';

type NotificationDetailHeaderProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationDetailHeader({ item, onSelect, compact }: NotificationDetailHeaderProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-detail-header">
      <NotificationAttachments items={[item]} />
      <NotificationPreview item={item} />
      <NotificationTags items={[item]} />
      <NotificationHistory items={[item]} />
      <Tag>Cancel</Tag>
      <Button>Delete</Button>
      <MapView title="Map view" />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>export</dd>
        <dt>Print 2</dt>
        <dd>archive</dd>
        <dt>Clear 3</dt>
        <dd>cancel</dd>
        <dt>Export 4</dt>
        <dd>export</dd>
        <dt>Share 5</dt>
        <dd>clear</dd>
        <dt>Send 6</dt>
        <dd>send</dd>
        <dt>Delete 7</dt>
        <dd>share</dd>
        <dt>Save 8</dt>
        <dd>cancel</dd>
        <dt>Details 9</dt>
        <dd>print</dd>
        <dt>Assign 10</dt>
        <dd>apply</dd>
        <dt>Import 11</dt>
        <dd>refresh</dd>
        <dt>Cancel 12</dt>
        <dd>assign</dd>
        <dt>Cancel 13</dt>
        <dd>cancel</dd>
        <dt>Assign 14</dt>
        <dd>delete</dd>
        <dt>Save 15</dt>
        <dd>download</dd>
      </dl>
    </article>
  );
}
