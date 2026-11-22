import { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { InvoiceQuickView } from '../../invoices/dialogs/InvoiceQuickView';
import { OrderAvatar } from '../components/OrderAvatar';
import { OrderHistoryItem } from '../components/OrderHistoryItem';
import { OrderNoteItem } from '../components/OrderNoteItem';
import type { Order, OrderInput } from '../types';

type OrderAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderAdvancedFields = ({ value, onChange, onSubmit }: OrderAdvancedFieldsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="order-advanced-fields">
      <OrderHistoryItem />
      <OrderNoteItem />
      <OrderAvatar label="Order avatar" />
      <TableRow />
      {open && <InvoiceQuickView onClose={handleClose} />}
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>duplicate</dd>
        <dt>Refresh 2</dt>
        <dd>details</dd>
        <dt>Share 3</dt>
        <dd>cancel</dd>
        <dt>Save 4</dt>
        <dd>details</dd>
        <dt>Export 5</dt>
        <dd>cancel</dd>
        <dt>Archive 6</dt>
        <dd>download</dd>
        <dt>Delete 7</dt>
        <dd>details</dd>
        <dt>Clear 8</dt>
        <dd>edit</dd>
      </dl>
    </form>
  );
};
