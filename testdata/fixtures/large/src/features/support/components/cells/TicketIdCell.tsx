import { useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';
import { Pagination } from '../../../../ui/Pagination/Pagination';

type TicketIdCellProps = {
  value: string;
};

export function TicketIdCell({ value }: TicketIdCellProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="ticket-id-cell">
      <Pagination variant="ghost" />
      <Icon size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>refresh</dd>
        <dt>Cancel 2</dt>
        <dd>cancel</dd>
        <dt>Filter 3</dt>
        <dd>details</dd>
        <dt>Export 4</dt>
        <dd>approve</dd>
        <dt>Save 5</dt>
        <dd>clear</dd>
        <dt>Share 6</dt>
        <dd>import</dd>
        <dt>Edit 7</dt>
        <dd>print</dd>
        <dt>Edit 8</dt>
        <dd>reject</dd>
      </dl>
    </span>
  );
}
