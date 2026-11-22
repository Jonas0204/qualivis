import { useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { Link } from '../../../ui/Link/Link';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { PaymentImportDialog } from '../dialogs/PaymentImportDialog';
import type { Payment } from '../types';
import { PaymentAssignee } from './PaymentAssignee';

type PaymentActivityPanelProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentActivityPanel = ({ items, onSelect, loading }: PaymentActivityPanelProps) => {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-activity-panel">
      {open && <PaymentImportDialog item={items[0]} onClose={handleClose} />}
      <PaymentAssignee item={items[0]} />
      <Spinner size="small" />
      <Link size="small">Refresh</Link>
      <Card size="small" />
      <UserAvatar title="User avatar" />
      <MoneyAmount />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
};
