import React, { useEffect, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { StatCard } from '../../../../ui/StatCard/StatCard';

export default function ReportAmountCell({ value }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="report-amount-cell">
      <StatCard size="small" />
      <Button>Export</Button>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>apply</dd>
        <dt>Delete 2</dt>
        <dd>download</dd>
        <dt>Clear 3</dt>
        <dd>assign</dd>
        <dt>Assign 4</dt>
        <dd>send</dd>
      </dl>
    </span>
  );
}
