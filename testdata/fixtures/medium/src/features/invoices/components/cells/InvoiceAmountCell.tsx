import { useState } from 'react';
import { DropdownMenu } from '../../../../ui/DropdownMenu/DropdownMenu';

type InvoiceAmountCellProps = {
  value: string;
};

export const InvoiceAmountCell = ({ value }: InvoiceAmountCellProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleReset = () => {
    setQuery('');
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="invoice-amount-cell">
      <DropdownMenu variant="ghost" />
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>details</dd>
        <dt>Duplicate 2</dt>
        <dd>send</dd>
        <dt>Share 3</dt>
        <dd>duplicate</dd>
        <dt>Duplicate 4</dt>
        <dd>details</dd>
        <dt>Cancel 5</dt>
        <dd>assign</dd>
        <dt>Archive 6</dt>
        <dd>assign</dd>
        <dt>Details 7</dt>
        <dd>clear</dd>
        <dt>Edit 8</dt>
        <dd>edit</dd>
        <dt>Save 9</dt>
        <dd>import</dd>
        <dt>Import 10</dt>
        <dd>filter</dd>
        <dt>Archive 11</dt>
        <dd>duplicate</dd>
        <dt>Cancel 12</dt>
        <dd>approve</dd>
      </dl>
    </span>
  );
};
