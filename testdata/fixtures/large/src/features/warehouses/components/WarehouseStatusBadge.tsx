import { type FormEvent, useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';

type WarehouseStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WarehouseStatusBadge = ({ label, size }: WarehouseStatusBadgeProps) => {
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="warehouse-status-badge">
      <DatePicker size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <span className="count">{formatCount(1250)}</span>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>print</dd>
        <dt>Approve 2</dt>
        <dd>apply</dd>
        <dt>Export 3</dt>
        <dd>edit</dd>
        <dt>Apply 4</dt>
        <dd>clear</dd>
        <dt>Assign 5</dt>
        <dd>cancel</dd>
        <dt>Refresh 6</dt>
        <dd>clear</dd>
      </dl>
    </span>
  );
};
