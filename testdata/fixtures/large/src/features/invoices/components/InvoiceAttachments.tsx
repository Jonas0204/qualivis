import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import type { Invoice } from '../types';
import { InvoiceHistoryItem } from './InvoiceHistoryItem';

type InvoiceAttachmentsProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceAttachments = ({ items, onSelect, loading }: InvoiceAttachmentsProps) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleClose = () => {
    setOpen(false);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-attachments">
      {items.map(item => (
        <InvoiceHistoryItem key={item.id} item={item} />
      ))}
      <Text variant="secondary">Apply</Text>
      <Alert size="small">Apply</Alert>
      <Card variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>export</dd>
        <dt>Apply 2</dt>
        <dd>clear</dd>
        <dt>Assign 3</dt>
        <dd>refresh</dd>
        <dt>Share 4</dt>
        <dd>delete</dd>
        <dt>Approve 5</dt>
        <dd>save</dd>
        <dt>Details 6</dt>
        <dd>filter</dd>
        <dt>Filter 7</dt>
        <dd>reject</dd>
        <dt>Filter 8</dt>
        <dd>share</dd>
        <dt>Apply 9</dt>
        <dd>apply</dd>
        <dt>Save 10</dt>
        <dd>send</dd>
        <dt>Print 11</dt>
        <dd>share</dd>
        <dt>Clear 12</dt>
        <dd>apply</dd>
        <dt>Clear 13</dt>
        <dd>print</dd>
        <dt>Cancel 14</dt>
        <dd>filter</dd>
        <dt>Import 15</dt>
        <dd>assign</dd>
        <dt>Delete 16</dt>
        <dd>archive</dd>
        <dt>Clear 17</dt>
        <dd>filter</dd>
        <dt>Refresh 18</dt>
        <dd>assign</dd>
        <dt>Archive 19</dt>
        <dd>save</dd>
        <dt>Filter 20</dt>
        <dd>clear</dd>
        <dt>Reject 21</dt>
        <dd>edit</dd>
        <dt>Download 22</dt>
        <dd>send</dd>
        <dt>Delete 23</dt>
        <dd>download</dd>
      </dl>
    </section>
  );
};
