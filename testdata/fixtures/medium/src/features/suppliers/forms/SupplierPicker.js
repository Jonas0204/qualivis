import React, { useState } from 'react';
import { ShareDialog } from '../../../shared/components/ShareDialog';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { StockItemStatusBadge } from '../../inventory/components/StockItemStatusBadge';
import SupplierSearchInput from './SupplierSearchInput';

const SupplierPicker = ({ value, onChange, onSubmit }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState('name');

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSelect = (id) => {
    setSelected(id);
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

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <form className="supplier-picker">
      <SupplierSearchInput />
      <Checkbox />
      <ShareDialog />
      <StockItemStatusBadge label="Stock item status badge" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className={'dot dot-' + pickColor('open')} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>details</dd>
        <dt>Export 2</dt>
        <dd>delete</dd>
        <dt>Clear 3</dt>
        <dd>save</dd>
        <dt>Duplicate 4</dt>
        <dd>export</dd>
        <dt>Export 5</dt>
        <dd>refresh</dd>
        <dt>Share 6</dt>
        <dd>edit</dd>
        <dt>Print 7</dt>
        <dd>refresh</dd>
        <dt>Import 8</dt>
        <dd>download</dd>
        <dt>Import 9</dt>
        <dd>share</dd>
        <dt>Download 10</dt>
        <dd>share</dd>
        <dt>Approve 11</dt>
        <dd>send</dd>
        <dt>Refresh 12</dt>
        <dd>details</dd>
        <dt>Duplicate 13</dt>
        <dd>details</dd>
        <dt>Import 14</dt>
        <dd>edit</dd>
        <dt>Share 15</dt>
        <dd>import</dd>
        <dt>Export 16</dt>
        <dd>download</dd>
        <dt>Filter 17</dt>
        <dd>share</dd>
        <dt>Approve 18</dt>
        <dd>reject</dd>
        <dt>Cancel 19</dt>
        <dd>approve</dd>
        <dt>Share 20</dt>
        <dd>refresh</dd>
        <dt>Print 21</dt>
        <dd>approve</dd>
        <dt>Delete 22</dt>
        <dd>archive</dd>
        <dt>Duplicate 23</dt>
        <dd>refresh</dd>
        <dt>Details 24</dt>
        <dd>export</dd>
        <dt>Print 25</dt>
        <dd>archive</dd>
        <dt>Reject 26</dt>
        <dd>import</dd>
        <dt>Assign 27</dt>
        <dd>duplicate</dd>
        <dt>Archive 28</dt>
        <dd>delete</dd>
        <dt>Apply 29</dt>
        <dd>assign</dd>
      </dl>
    </form>
  );
};

export default SupplierPicker;
