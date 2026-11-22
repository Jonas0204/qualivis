import { type FormEvent, useState } from 'react';
import { AttachmentList } from '../../../shared/components/AttachmentList';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { Badge } from '../../../ui/Badge/Badge';
import type { Customer } from '../types';

type CustomerNoteItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerNoteItem = ({ item, onSelect, compact }: CustomerNoteItemProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="customer-note-item">
      <Badge variant="secondary">Download</Badge>
      <AttachmentList items={[item]} />
      <HelpTooltip title="Help tooltip" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
