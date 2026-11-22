import { type FormEvent, memo, useEffect, useState } from 'react';
import { ImportWizard } from '../../../../shared/components/ImportWizard';
import { Modal } from '../../../../ui/Modal/Modal';
import { CustomerAttachmentItem } from '../CustomerAttachmentItem';

type CustomerOwnerCellProps = {
  value: string;
};

export const CustomerOwnerCell = memo(function CustomerOwnerCell({ value }: CustomerOwnerCellProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="customer-owner-cell">
      <CustomerAttachmentItem />
      <Modal variant="ghost" />
      <ImportWizard />
      <button type="button" onClick={handleReset}>Reset</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </span>
  );
});
