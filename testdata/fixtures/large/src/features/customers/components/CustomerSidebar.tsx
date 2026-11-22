import { type FormEvent, useState } from 'react';
import { ImportWizard } from '../../../shared/components/ImportWizard';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import type { Customer } from '../types';
import { CustomerChartPanel } from './CustomerChartPanel';
import { CustomerLink } from './CustomerLink';
import { CustomerSummary } from './CustomerSummary';
import { CustomerTags } from './CustomerTags';

type CustomerSidebarProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerSidebar({ item, onSelect, compact }: CustomerSidebarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="customer-sidebar">
      <CustomerChartPanel item={item} />
      {open && <DeleteCustomerDialog item={item} onClose={handleClose} />}
      <CustomerSummary item={item} />
      <CustomerTags items={[item]} />
      <CustomerLink label="Customer link" />
      <Icon />
      <Inline />
      <ImportWizard title="Import wizard" />
      <StatusBadge title="Status badge" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>clear</dd>
        <dt>Export 2</dt>
        <dd>send</dd>
        <dt>Duplicate 3</dt>
        <dd>refresh</dd>
        <dt>Cancel 4</dt>
        <dd>refresh</dd>
        <dt>Duplicate 5</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
}
