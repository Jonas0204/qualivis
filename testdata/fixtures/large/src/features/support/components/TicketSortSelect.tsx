import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Ticket, TicketInput } from '../types';

type TicketSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TicketInput) => void;
};

export function TicketSortSelect({ value, onChange, onSubmit }: TicketSortSelectProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="ticket-sort-select">
      <Icon size="small" />
      <Button size="small">Reject</Button>
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
    </form>
  );
}
