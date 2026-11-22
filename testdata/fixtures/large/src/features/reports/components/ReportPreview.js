import React, { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { OrderPicker } from '../../orders/forms/OrderPicker';
import ReportColumnToggle from './ReportColumnToggle';
import ReportSkeletonRow from './ReportSkeletonRow';

export default function ReportPreview({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="report-preview">
      <ReportColumnToggle />
      <ReportSkeletonRow label="Report skeleton row" />
      <Badge size="small">Duplicate</Badge>
      <Button>Filter</Button>
      <OrderPicker />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
}
