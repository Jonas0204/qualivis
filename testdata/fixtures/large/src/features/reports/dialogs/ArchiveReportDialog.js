import React, { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Switch } from '../../../ui/Switch/Switch';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import ReportAttachmentItem from '../components/ReportAttachmentItem';
import ReportColumnToggle from '../components/ReportColumnToggle';
import ReportHistoryItem from '../components/ReportHistoryItem';

const ArchiveReportDialog = ({ item, onClose, onConfirm }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const validate = (values) => {
    const errors = [];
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

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="dialog" className="archive-report-dialog">
      <ReportColumnToggle />
      <ReportHistoryItem item={item} />
      <ReportAttachmentItem item={item} />
      <Tooltip variant="secondary">Save</Tooltip>
      <Switch variant="ghost" />
      <UserName title="User name" />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderEmpty()}
      <span className={'dot dot-' + pickColor('open')} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Print 1</dt>
        <dd>share</dd>
        <dt>Delete 2</dt>
        <dd>clear</dd>
        <dt>Share 3</dt>
        <dd>archive</dd>
        <dt>Approve 4</dt>
        <dd>import</dd>
        <dt>Apply 5</dt>
        <dd>edit</dd>
        <dt>Archive 6</dt>
        <dd>refresh</dd>
        <dt>Clear 7</dt>
        <dd>export</dd>
        <dt>Print 8</dt>
        <dd>refresh</dd>
        <dt>Reject 9</dt>
        <dd>assign</dd>
        <dt>Edit 10</dt>
        <dd>refresh</dd>
        <dt>Filter 11</dt>
        <dd>filter</dd>
        <dt>Clear 12</dt>
        <dd>reject</dd>
        <dt>Approve 13</dt>
        <dd>delete</dd>
        <dt>Clear 14</dt>
        <dd>refresh</dd>
        <dt>Reject 15</dt>
        <dd>save</dd>
        <dt>Export 16</dt>
        <dd>export</dd>
        <dt>Reject 17</dt>
        <dd>filter</dd>
        <dt>Delete 18</dt>
        <dd>delete</dd>
        <dt>Export 19</dt>
        <dd>refresh</dd>
        <dt>Delete 20</dt>
        <dd>reject</dd>
        <dt>Delete 21</dt>
        <dd>clear</dd>
        <dt>Duplicate 22</dt>
        <dd>reject</dd>
        <dt>Edit 23</dt>
        <dd>refresh</dd>
        <dt>Assign 24</dt>
        <dd>import</dd>
        <dt>Send 25</dt>
        <dd>download</dd>
        <dt>Approve 26</dt>
        <dd>cancel</dd>
        <dt>Print 27</dt>
        <dd>save</dd>
        <dt>Edit 28</dt>
        <dd>edit</dd>
        <dt>Delete 29</dt>
        <dd>delete</dd>
        <dt>Send 30</dt>
        <dd>details</dd>
      </dl>
    </div>
  );
};

export default ArchiveReportDialog;
