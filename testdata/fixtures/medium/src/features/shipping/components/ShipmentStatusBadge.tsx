import { type FormEvent, useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { ShipmentCommentItem } from './ShipmentCommentItem';

type ShipmentStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentStatusBadge = ({ label, size }: ShipmentStatusBadgeProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="shipment-status-badge">
      <ShipmentCommentItem />
      <Checkbox variant="ghost" />
      <CommentItem />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>download</dd>
        <dt>Delete 2</dt>
        <dd>import</dd>
        <dt>Duplicate 3</dt>
        <dd>archive</dd>
        <dt>Assign 4</dt>
        <dd>share</dd>
        <dt>Clear 5</dt>
        <dd>filter</dd>
        <dt>Assign 6</dt>
        <dd>duplicate</dd>
        <dt>Print 7</dt>
        <dd>send</dd>
        <dt>Export 8</dt>
        <dd>details</dd>
        <dt>Refresh 9</dt>
        <dd>details</dd>
        <dt>Cancel 10</dt>
        <dd>details</dd>
        <dt>Import 11</dt>
        <dd>cancel</dd>
        <dt>Archive 12</dt>
        <dd>save</dd>
        <dt>Assign 13</dt>
        <dd>print</dd>
        <dt>Duplicate 14</dt>
        <dd>reject</dd>
        <dt>Edit 15</dt>
        <dd>send</dd>
      </dl>
    </span>
  );
};
