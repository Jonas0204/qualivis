import { type FormEvent, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';

type StockItemSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemSkeletonRow({ label, size }: StockItemSkeletonRowProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="stock-item-skeleton-row">
      <Badge size="small">Delete</Badge>
    </span>
  );
}
