import React, { useState } from 'react';
import { TagList } from '../../../../shared/components/TagList';
import { Button } from '../../../../ui/Button/Button';
import { TableRow } from '../../../../ui/TableRow/TableRow';

const ReportOwnerCell = ({ value }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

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

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="report-owner-cell">
      <TableRow size="small" />
      <Button variant="secondary">Import</Button>
      <TagList items={[]} />
      <button type="button" onClick={handleReset}>Reset</button>
      <time>{formatDate('2024-03-01')}</time>
    </span>
  );
};

export default ReportOwnerCell;
