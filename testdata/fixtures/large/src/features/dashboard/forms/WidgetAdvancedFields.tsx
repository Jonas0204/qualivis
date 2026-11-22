import { useEffect, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Text } from '../../../ui/Text/Text';
import { WidgetNoteItem } from '../components/WidgetNoteItem';
import type { Widget, WidgetInput } from '../types';

type WidgetAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export function WidgetAdvancedFields({ value, onChange, onSubmit }: WidgetAdvancedFieldsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="widget-advanced-fields">
      <WidgetNoteItem />
      <Text size="small">Export</Text>
      <Alert>Assign</Alert>
      <TableRow />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>send</dd>
        <dt>Download 2</dt>
        <dd>filter</dd>
        <dt>Details 3</dt>
        <dd>print</dd>
        <dt>Reject 4</dt>
        <dd>edit</dd>
        <dt>Save 5</dt>
        <dd>clear</dd>
        <dt>Send 6</dt>
        <dd>delete</dd>
        <dt>Export 7</dt>
        <dd>print</dd>
        <dt>Import 8</dt>
        <dd>delete</dd>
        <dt>Clear 9</dt>
        <dd>clear</dd>
        <dt>Approve 10</dt>
        <dd>clear</dd>
        <dt>Details 11</dt>
        <dd>export</dd>
        <dt>Edit 12</dt>
        <dd>send</dd>
        <dt>Filter 13</dt>
        <dd>edit</dd>
        <dt>Delete 14</dt>
        <dd>download</dd>
        <dt>Filter 15</dt>
        <dd>edit</dd>
        <dt>Cancel 16</dt>
        <dd>approve</dd>
        <dt>Filter 17</dt>
        <dd>clear</dd>
        <dt>Send 18</dt>
        <dd>duplicate</dd>
        <dt>Filter 19</dt>
        <dd>edit</dd>
        <dt>Archive 20</dt>
        <dd>save</dd>
        <dt>Send 21</dt>
        <dd>archive</dd>
        <dt>Save 22</dt>
        <dd>download</dd>
      </dl>
    </form>
  );
}
