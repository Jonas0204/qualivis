import { type FormEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';
import type { Invoice } from '../types';
import { InvoiceAttachmentItem } from './InvoiceAttachmentItem';
import { InvoiceCommentItem } from './InvoiceCommentItem';
import { InvoiceStatusBadge } from './InvoiceStatusBadge';

type InvoiceAttachmentsProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceAttachments = ({ items, onSelect, loading }: InvoiceAttachmentsProps) => {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-attachments">
      <InvoiceStatusBadge label="Invoice status badge" />
      <InvoiceAttachmentItem item={items[0]} />
      {items.map(item => (
        <InvoiceCommentItem key={item.id} item={item} />
      ))}
      <Icon size="small" />
      <Text size="small">Cancel</Text>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {renderEmpty()}
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>assign</dd>
        <dt>Import 2</dt>
        <dd>assign</dd>
        <dt>Delete 3</dt>
        <dd>approve</dd>
        <dt>Reject 4</dt>
        <dd>filter</dd>
        <dt>Send 5</dt>
        <dd>send</dd>
        <dt>Import 6</dt>
        <dd>export</dd>
        <dt>Assign 7</dt>
        <dd>send</dd>
        <dt>Download 8</dt>
        <dd>print</dd>
      </dl>
    </section>
  );
};
