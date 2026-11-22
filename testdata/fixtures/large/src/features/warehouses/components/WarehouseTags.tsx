import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Warehouse } from '../types';
import { WarehouseActionsMenu } from './WarehouseActionsMenu';
import { WarehouseSortSelect } from './WarehouseSortSelect';

type WarehouseTagsProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WarehouseTags = ({ items, onSelect, loading }: WarehouseTagsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-tags">
      <WarehouseActionsMenu />
      <WarehouseSortSelect />
      <Button size="small">Edit</Button>
      <IconButton />
      <TextInput size="small" />
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderEmpty()}
      {renderCount(3)}
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>import</dd>
        <dt>Send 2</dt>
        <dd>send</dd>
        <dt>Reject 3</dt>
        <dd>delete</dd>
        <dt>Cancel 4</dt>
        <dd>export</dd>
        <dt>Assign 5</dt>
        <dd>delete</dd>
        <dt>Import 6</dt>
        <dd>assign</dd>
        <dt>Reject 7</dt>
        <dd>export</dd>
        <dt>Duplicate 8</dt>
        <dd>export</dd>
        <dt>Archive 9</dt>
        <dd>details</dd>
        <dt>Approve 10</dt>
        <dd>duplicate</dd>
        <dt>Apply 11</dt>
        <dd>assign</dd>
        <dt>Save 12</dt>
        <dd>send</dd>
        <dt>Clear 13</dt>
        <dd>share</dd>
        <dt>Delete 14</dt>
        <dd>approve</dd>
        <dt>Filter 15</dt>
        <dd>cancel</dd>
        <dt>Cancel 16</dt>
        <dd>cancel</dd>
        <dt>Print 17</dt>
        <dd>cancel</dd>
        <dt>Reject 18</dt>
        <dd>clear</dd>
        <dt>Assign 19</dt>
        <dd>save</dd>
        <dt>Cancel 20</dt>
        <dd>cancel</dd>
        <dt>Details 21</dt>
        <dd>clear</dd>
        <dt>Duplicate 22</dt>
        <dd>clear</dd>
      </dl>
    </section>
  );
};
