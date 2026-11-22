import { memo } from 'react';
import { Table } from '../../../ui/Table/Table';

type InvoiceStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoiceStatusBadge = memo(function InvoiceStatusBadge({ label, size }: InvoiceStatusBadgeProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="invoice-status-badge">
      <Table size="small" />
      {renderCount(3)}
    </span>
  );
});
