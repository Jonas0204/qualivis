import { memo, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { InvoiceDateCell } from './cells/InvoiceDateCell';

type InvoicePriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoicePriorityIcon = memo(function InvoicePriorityIcon({ label, size }: InvoicePriorityIconProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="invoice-priority-icon">
      <InvoiceDateCell value="–" />
      <Heading>Apply</Heading>
      <button type="button" onClick={handleOpen}>Open</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>edit</dd>
        <dt>Details 2</dt>
        <dd>details</dd>
        <dt>Reject 3</dt>
        <dd>assign</dd>
        <dt>Apply 4</dt>
        <dd>clear</dd>
        <dt>Details 5</dt>
        <dd>export</dd>
        <dt>Send 6</dt>
        <dd>reject</dd>
        <dt>Assign 7</dt>
        <dd>clear</dd>
      </dl>
    </span>
  );
});
