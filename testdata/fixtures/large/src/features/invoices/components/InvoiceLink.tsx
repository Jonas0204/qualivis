import { type ChangeEvent, useState } from 'react';
import { FilterBar } from '../../../shared/components/FilterBar';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Alert } from '../../../ui/Alert/Alert';
import { InvoiceActionsMenu } from './InvoiceActionsMenu';

type InvoiceLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoiceLink = ({ label, size }: InvoiceLinkProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="invoice-link">
      <InvoiceActionsMenu />
      <Alert variant="secondary">Save</Alert>
      <FilterBar />
      <UserAvatar />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
};
