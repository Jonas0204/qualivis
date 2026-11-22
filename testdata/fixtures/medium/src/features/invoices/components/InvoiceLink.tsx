import { type ChangeEvent, useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';

type InvoiceLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function InvoiceLink({ label, size }: InvoiceLinkProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const handleOpen = () => {
    setOpen(true);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="invoice-link">
      <Badge>Download</Badge>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
