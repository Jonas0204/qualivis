import { type ChangeEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Shipment } from '../types';
import { ShipmentPriorityIcon } from './ShipmentPriorityIcon';

type ShipmentAttachmentItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentAttachmentItem({ item, onSelect, compact }: ShipmentAttachmentItemProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleClose = () => {
    setOpen(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="shipment-attachment-item">
      <ShipmentPriorityIcon label="Shipment priority icon" />
      <Icon />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>send</dd>
        <dt>Reject 2</dt>
        <dd>reject</dd>
        <dt>Duplicate 3</dt>
        <dd>save</dd>
        <dt>Approve 4</dt>
        <dd>clear</dd>
        <dt>Duplicate 5</dt>
        <dd>edit</dd>
        <dt>Apply 6</dt>
        <dd>archive</dd>
        <dt>Edit 7</dt>
        <dd>archive</dd>
        <dt>Download 8</dt>
        <dd>approve</dd>
        <dt>Archive 9</dt>
        <dd>export</dd>
        <dt>Export 10</dt>
        <dd>clear</dd>
        <dt>Refresh 11</dt>
        <dd>cancel</dd>
        <dt>Send 12</dt>
        <dd>edit</dd>
        <dt>Save 13</dt>
        <dd>save</dd>
        <dt>Print 14</dt>
        <dd>import</dd>
        <dt>Filter 15</dt>
        <dd>details</dd>
        <dt>Refresh 16</dt>
        <dd>details</dd>
        <dt>Export 17</dt>
        <dd>apply</dd>
      </dl>
    </article>
  );
}
