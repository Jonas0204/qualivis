import React, { useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import DeleteSupplierDialog from '../dialogs/DeleteSupplierDialog';
import SupplierImportDialog from '../dialogs/SupplierImportDialog';
import SupplierQuickView from '../dialogs/SupplierQuickView';
import SupplierChartPanel from './SupplierChartPanel';
import SupplierColumnToggle from './SupplierColumnToggle';

export default function SupplierFilters({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="supplier-filters">
      {open && <SupplierQuickView onClose={handleClose} />}
      {open && <DeleteSupplierDialog onClose={handleClose} />}
      {open && <SupplierImportDialog onClose={handleClose} />}
      <SupplierChartPanel />
      <SupplierColumnToggle />
      <Toolbar />
      <TableCell />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>print</dd>
        <dt>Send 2</dt>
        <dd>export</dd>
        <dt>Print 3</dt>
        <dd>archive</dd>
        <dt>Apply 4</dt>
        <dd>print</dd>
        <dt>Assign 5</dt>
        <dd>cancel</dd>
        <dt>Send 6</dt>
        <dd>export</dd>
        <dt>Approve 7</dt>
        <dd>refresh</dd>
      </dl>
    </form>
  );
}
