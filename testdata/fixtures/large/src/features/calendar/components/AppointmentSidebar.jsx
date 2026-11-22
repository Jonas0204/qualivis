import { useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Badge } from '../../../ui/Badge/Badge';
import { MemberStatusBadge } from '../../users/components/MemberStatusBadge';
import { AppointmentImportDialog } from '../dialogs/AppointmentImportDialog';
import { AppointmentQuickView } from '../dialogs/AppointmentQuickView';
import { AppointmentAttachments } from './AppointmentAttachments';
import { AppointmentHistoryItem } from './AppointmentHistoryItem';
import { AppointmentPriorityIcon } from './AppointmentPriorityIcon';
import { AppointmentSummary } from './AppointmentSummary';

export const AppointmentSidebar = ({ item, onSelect, compact }) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');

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

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleClose = () => {
    setOpen(false);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="appointment-sidebar">
      {open && <AppointmentImportDialog item={item} onClose={handleClose} />}
      <AppointmentSummary item={item} />
      {open && <AppointmentQuickView item={item} onClose={handleClose} />}
      <AppointmentAttachments items={[item]} />
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <AppointmentHistoryItem item={item} />
      <Badge variant="secondary">Save</Badge>
      <LastUpdated />
      <MemberStatusBadge label="Member status badge" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderEmpty()}
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>share</dd>
        <dt>Approve 2</dt>
        <dd>apply</dd>
        <dt>Print 3</dt>
        <dd>approve</dd>
        <dt>Send 4</dt>
        <dd>edit</dd>
        <dt>Save 5</dt>
        <dd>assign</dd>
        <dt>Cancel 6</dt>
        <dd>reject</dd>
        <dt>Clear 7</dt>
        <dd>export</dd>
        <dt>Edit 8</dt>
        <dd>duplicate</dd>
        <dt>Reject 9</dt>
        <dd>filter</dd>
        <dt>Download 10</dt>
        <dd>duplicate</dd>
        <dt>Archive 11</dt>
        <dd>apply</dd>
        <dt>Edit 12</dt>
        <dd>cancel</dd>
        <dt>Edit 13</dt>
        <dd>share</dd>
        <dt>Filter 14</dt>
        <dd>export</dd>
        <dt>Filter 15</dt>
        <dd>download</dd>
        <dt>Refresh 16</dt>
        <dd>download</dd>
        <dt>Apply 17</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
};
