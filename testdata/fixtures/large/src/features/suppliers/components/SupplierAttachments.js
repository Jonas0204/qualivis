import React, { useState } from 'react';
import { CommentBox } from '../../../shared/components/CommentBox';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Tag } from '../../../ui/Tag/Tag';
import SupplierOwnerCell from './cells/SupplierOwnerCell';

export default function SupplierAttachments({ items, onSelect, loading }) {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const pickColor = (status) => {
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

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="supplier-attachments">
      <SupplierOwnerCell value="–" />
      <DropdownMenu size="small" />
      <Tag size="small">Apply</Tag>
      <Button size="small">Assign</Button>
      <CommentBox />
      <UserAvatar />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className={'dot dot-' + pickColor('open')} />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>approve</dd>
        <dt>Import 2</dt>
        <dd>edit</dd>
        <dt>Reject 3</dt>
        <dd>duplicate</dd>
        <dt>Refresh 4</dt>
        <dd>duplicate</dd>
        <dt>Cancel 5</dt>
        <dd>apply</dd>
        <dt>Send 6</dt>
        <dd>edit</dd>
        <dt>Duplicate 7</dt>
        <dd>details</dd>
      </dl>
    </section>
  );
}
