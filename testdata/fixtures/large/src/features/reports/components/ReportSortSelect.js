import React, { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';

const ReportSortSelect = ({ value, onChange, onSubmit }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="report-sort-select">
      <Menu variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>approve</dd>
        <dt>Print 2</dt>
        <dd>send</dd>
        <dt>Cancel 3</dt>
        <dd>clear</dd>
        <dt>Cancel 4</dt>
        <dd>filter</dd>
        <dt>Filter 5</dt>
        <dd>export</dd>
        <dt>Save 6</dt>
        <dd>import</dd>
        <dt>Approve 7</dt>
        <dd>refresh</dd>
        <dt>Apply 8</dt>
        <dd>import</dd>
        <dt>Refresh 9</dt>
        <dd>filter</dd>
        <dt>Cancel 10</dt>
        <dd>share</dd>
        <dt>Archive 11</dt>
        <dd>save</dd>
        <dt>Details 12</dt>
        <dd>share</dd>
        <dt>Export 13</dt>
        <dd>approve</dd>
        <dt>Assign 14</dt>
        <dd>refresh</dd>
        <dt>Clear 15</dt>
        <dd>refresh</dd>
        <dt>Apply 16</dt>
        <dd>duplicate</dd>
        <dt>Share 17</dt>
        <dd>save</dd>
        <dt>Delete 18</dt>
        <dd>import</dd>
        <dt>Import 19</dt>
        <dd>export</dd>
        <dt>Filter 20</dt>
        <dd>clear</dd>
        <dt>Duplicate 21</dt>
        <dd>edit</dd>
        <dt>Download 22</dt>
        <dd>apply</dd>
        <dt>Archive 23</dt>
        <dd>save</dd>
      </dl>
    </form>
  );
};

export default ReportSortSelect;
