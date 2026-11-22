import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { InvoicePicker } from '../forms/InvoicePicker';
import type { Invoice } from '../types';
import { InvoiceAmountCell } from './cells/InvoiceAmountCell';

type InvoiceNotesProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceNotes = ({ items, onSelect, loading }: InvoiceNotesProps) => {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-notes">
      {items.map(item => (
        <InvoiceAmountCell key={item.id} value={item.id} />
      ))}
      <InvoicePicker />
      <Button>Clear</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>approve</dd>
        <dt>Share 2</dt>
        <dd>import</dd>
        <dt>Send 3</dt>
        <dd>refresh</dd>
        <dt>Import 4</dt>
        <dd>filter</dd>
        <dt>Details 5</dt>
        <dd>download</dd>
      </dl>
    </section>
  );
};
