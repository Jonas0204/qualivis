import { useEffect, useState } from 'react';
import { TableRow } from '../../../../ui/TableRow/TableRow';
import { ShipmentPicker } from '../../forms/ShipmentPicker';

type ShipmentAmountCellProps = {
  value: string;
};

export const ShipmentAmountCell = ({ value }: ShipmentAmountCellProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="shipment-amount-cell">
      <ShipmentPicker />
      <TableRow />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>clear</dd>
        <dt>Refresh 2</dt>
        <dd>apply</dd>
        <dt>Edit 3</dt>
        <dd>cancel</dd>
        <dt>Approve 4</dt>
        <dd>duplicate</dd>
        <dt>Filter 5</dt>
        <dd>delete</dd>
        <dt>Reject 6</dt>
        <dd>duplicate</dd>
        <dt>Save 7</dt>
        <dd>send</dd>
        <dt>Refresh 8</dt>
        <dd>duplicate</dd>
      </dl>
    </span>
  );
};
