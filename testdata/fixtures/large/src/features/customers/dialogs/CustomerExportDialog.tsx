import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import { CustomerDateCell } from '../components/cells/CustomerDateCell';
import { CustomerAvatar } from '../components/CustomerAvatar';
import type { Customer } from '../types';

type CustomerExportDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const CustomerExportDialog = ({ item, onClose, onConfirm }: CustomerExportDialogProps) => {
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="dialog" className="customer-export-dialog">
      <CustomerAvatar label="Customer avatar" />
      <CustomerDateCell value={item.id} />
      <Table />
      <Icon size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
