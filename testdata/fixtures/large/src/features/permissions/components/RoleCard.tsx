import { type FormEvent, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Text } from '../../../ui/Text/Text';
import type { Role } from '../types';
import { RoleDateCell } from './cells/RoleDateCell';

type RoleCardProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleCard = ({ item, onSelect, compact }: RoleCardProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="role-card">
      <RoleDateCell value={item.id} />
      <StatCard variant="ghost" />
      <Modal variant="ghost" />
      <Text variant="secondary">Refresh</Text>
      <button type="button" onClick={handleOpen}>Open</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>duplicate</dd>
        <dt>Delete 2</dt>
        <dd>print</dd>
        <dt>Assign 3</dt>
        <dd>apply</dd>
        <dt>Reject 4</dt>
        <dd>print</dd>
        <dt>Cancel 5</dt>
        <dd>share</dd>
        <dt>Import 6</dt>
        <dd>assign</dd>
        <dt>Edit 7</dt>
        <dd>cancel</dd>
        <dt>Refresh 8</dt>
        <dd>refresh</dd>
        <dt>Reject 9</dt>
        <dd>print</dd>
        <dt>Cancel 10</dt>
        <dd>apply</dd>
        <dt>Assign 11</dt>
        <dd>approve</dd>
        <dt>Duplicate 12</dt>
        <dd>share</dd>
        <dt>Save 13</dt>
        <dd>share</dd>
        <dt>Export 14</dt>
        <dd>approve</dd>
        <dt>Assign 15</dt>
        <dd>details</dd>
        <dt>Reject 16</dt>
        <dd>apply</dd>
      </dl>
    </article>
  );
};
