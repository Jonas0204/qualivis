import { type FormEvent, useState } from 'react';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { KpiTile } from '../../../shared/components/KpiTile';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { ProductAdvancedFields } from '../forms/ProductAdvancedFields';
import { ProductDateCell } from './cells/ProductDateCell';
import { ProductTagChip } from './ProductTagChip';

type ProductTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ProductTabs({ onAction, disabled }: ProductTabsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="product-tabs">
      <ProductAdvancedFields />
      <ProductDateCell value="–" />
      <ProductTagChip label="Product tag chip" />
      <Button size="small">Assign</Button>
      <Heading size="small">Approve</Heading>
      <KpiTile title="Kpi tile" />
      <FeatureFlag />
      {renderCount(3)}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className="count">{formatCount(1250)}</span>
      {renderEmpty()}
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>delete</dd>
        <dt>Import 2</dt>
        <dd>download</dd>
        <dt>Send 3</dt>
        <dd>share</dd>
        <dt>Import 4</dt>
        <dd>export</dd>
        <dt>Reject 5</dt>
        <dd>clear</dd>
        <dt>Share 6</dt>
        <dd>duplicate</dd>
        <dt>Export 7</dt>
        <dd>archive</dd>
        <dt>Send 8</dt>
        <dd>print</dd>
        <dt>Send 9</dt>
        <dd>send</dd>
        <dt>Save 10</dt>
        <dd>reject</dd>
        <dt>Share 11</dt>
        <dd>edit</dd>
        <dt>Details 12</dt>
        <dd>reject</dd>
        <dt>Send 13</dt>
        <dd>filter</dd>
        <dt>Refresh 14</dt>
        <dd>print</dd>
        <dt>Apply 15</dt>
        <dd>apply</dd>
        <dt>Archive 16</dt>
        <dd>import</dd>
        <dt>Print 17</dt>
        <dd>duplicate</dd>
        <dt>Share 18</dt>
        <dd>refresh</dd>
        <dt>Import 19</dt>
        <dd>archive</dd>
        <dt>Approve 20</dt>
        <dd>refresh</dd>
      </dl>
    </div>
  );
}
