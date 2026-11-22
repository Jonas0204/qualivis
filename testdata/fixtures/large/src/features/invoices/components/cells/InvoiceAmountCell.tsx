import { memo, useState } from 'react';
import { Divider } from '../../../../ui/Divider/Divider';
import { IconButton } from '../../../../ui/IconButton/IconButton';

type InvoiceAmountCellProps = {
  value: string;
};

export const InvoiceAmountCell = memo(function InvoiceAmountCell({ value }: InvoiceAmountCellProps) {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const pickColor = (status: string) => {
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="invoice-amount-cell">
      <IconButton size="small" />
      <Divider size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>assign</dd>
        <dt>Assign 2</dt>
        <dd>share</dd>
        <dt>Cancel 3</dt>
        <dd>filter</dd>
        <dt>Filter 4</dt>
        <dd>duplicate</dd>
        <dt>Send 5</dt>
        <dd>send</dd>
      </dl>
    </span>
  );
});
