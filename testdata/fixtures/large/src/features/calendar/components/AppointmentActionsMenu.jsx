import { memo, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';

export const AppointmentActionsMenu = memo(function AppointmentActionsMenu({ onAction, disabled }) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const handleSelect = (id) => {
    setSelected(id);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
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

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="appointment-actions-menu">
      <Heading>Clear</Heading>
      <KeyValueList size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderEmpty()}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleNextPage}>Next</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>duplicate</dd>
        <dt>Clear 2</dt>
        <dd>delete</dd>
        <dt>Clear 3</dt>
        <dd>reject</dd>
        <dt>Duplicate 4</dt>
        <dd>duplicate</dd>
        <dt>Export 5</dt>
        <dd>apply</dd>
        <dt>Duplicate 6</dt>
        <dd>download</dd>
        <dt>Details 7</dt>
        <dd>save</dd>
        <dt>Reject 8</dt>
        <dd>share</dd>
        <dt>Reject 9</dt>
        <dd>share</dd>
        <dt>Import 10</dt>
        <dd>details</dd>
        <dt>Clear 11</dt>
        <dd>reject</dd>
        <dt>Refresh 12</dt>
        <dd>save</dd>
        <dt>Refresh 13</dt>
        <dd>download</dd>
        <dt>Refresh 14</dt>
        <dd>duplicate</dd>
        <dt>Refresh 15</dt>
        <dd>assign</dd>
        <dt>Refresh 16</dt>
        <dd>cancel</dd>
        <dt>Duplicate 17</dt>
        <dd>edit</dd>
        <dt>Edit 18</dt>
        <dd>import</dd>
        <dt>Archive 19</dt>
        <dd>edit</dd>
        <dt>Print 20</dt>
        <dd>duplicate</dd>
        <dt>Edit 21</dt>
        <dd>duplicate</dd>
        <dt>Apply 22</dt>
        <dd>send</dd>
        <dt>Delete 23</dt>
        <dd>save</dd>
        <dt>Archive 24</dt>
        <dd>export</dd>
        <dt>Archive 25</dt>
        <dd>refresh</dd>
      </dl>
    </div>
  );
});
