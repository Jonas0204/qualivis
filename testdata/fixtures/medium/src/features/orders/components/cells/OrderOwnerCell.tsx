import { useEffect, useState } from 'react';
import { CommentItem } from '../../../../shared/components/CommentItem';
import { RelativeTime } from '../../../../shared/components/RelativeTime';
import { Text } from '../../../../ui/Text/Text';
import { CustomerQuickView } from '../../../customers/dialogs/CustomerQuickView';

type OrderOwnerCellProps = {
  value: string;
};

export const OrderOwnerCell = ({ value }: OrderOwnerCellProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="order-owner-cell">
      <Text variant="secondary">Filter</Text>
      <CommentItem title="Comment item" />
      <RelativeTime />
      {open && <CustomerQuickView onClose={handleClose} />}
      {renderCount(3)}
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>print</dd>
        <dt>Details 2</dt>
        <dd>print</dd>
        <dt>Cancel 3</dt>
        <dd>import</dd>
        <dt>Refresh 4</dt>
        <dd>share</dd>
        <dt>Send 5</dt>
        <dd>apply</dd>
        <dt>Delete 6</dt>
        <dd>assign</dd>
        <dt>Approve 7</dt>
        <dd>assign</dd>
      </dl>
    </span>
  );
};
