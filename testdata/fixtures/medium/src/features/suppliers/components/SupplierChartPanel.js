import React, { useEffect, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { TextInput } from '../../../ui/TextInput/TextInput';
import SupplierAvatar from './SupplierAvatar';
import SupplierCommentItem from './SupplierCommentItem';
import SupplierTooltip from './SupplierTooltip';

export default function SupplierChartPanel({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-chart-panel">
      <SupplierTooltip label="Supplier tooltip" />
      <SupplierCommentItem item={item} />
      <SupplierAvatar label="Supplier avatar" />
      <TextInput />
      <Icon variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleReset}>Reset</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>cancel</dd>
        <dt>Duplicate 2</dt>
        <dd>clear</dd>
        <dt>Delete 3</dt>
        <dd>delete</dd>
        <dt>Clear 4</dt>
        <dd>apply</dd>
        <dt>Archive 5</dt>
        <dd>clear</dd>
        <dt>Edit 6</dt>
        <dd>delete</dd>
        <dt>Print 7</dt>
        <dd>send</dd>
        <dt>Assign 8</dt>
        <dd>approve</dd>
        <dt>Clear 9</dt>
        <dd>reject</dd>
        <dt>Reject 10</dt>
        <dd>edit</dd>
        <dt>Download 11</dt>
        <dd>share</dd>
        <dt>Save 12</dt>
        <dd>print</dd>
        <dt>Archive 13</dt>
        <dd>archive</dd>
      </dl>
    </article>
  );
}
