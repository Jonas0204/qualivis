import { type FormEvent, memo, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import type { Customer } from '../types';

type CustomerAttachmentItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerAttachmentItem = memo(function CustomerAttachmentItem({ item, onSelect, compact }: CustomerAttachmentItemProps) {
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="customer-attachment-item">
      <Avatar size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
});
