import { useEffect, useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Divider } from '../../../ui/Divider/Divider';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { AppointmentPicker } from '../forms/AppointmentPicker';
import { AppointmentAvatar } from './AppointmentAvatar';

export function AppointmentMetaList({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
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

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="appointment-meta-list">
      <AppointmentAvatar label="Appointment avatar" />
      <AppointmentPicker />
      <Spinner />
      <Divider />
      <Tooltip variant="secondary">Export</Tooltip>
      <UserAvatar />
      <RelativeTime title="Relative time" />
      <button type="button" onClick={handleOpen}>Open</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>refresh</dd>
        <dt>Refresh 2</dt>
        <dd>archive</dd>
        <dt>Delete 3</dt>
        <dd>send</dd>
        <dt>Refresh 4</dt>
        <dd>share</dd>
        <dt>Import 5</dt>
        <dd>assign</dd>
        <dt>Apply 6</dt>
        <dd>filter</dd>
        <dt>Print 7</dt>
        <dd>clear</dd>
        <dt>Assign 8</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
}
