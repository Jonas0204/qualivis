import { type FormEvent, useState } from 'react';
import { ImportWizard } from '../../../shared/components/ImportWizard';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import type { Customer } from '../types';
import { CustomerAmountCell } from './cells/CustomerAmountCell';
import { CustomerNoteItem } from './CustomerNoteItem';
import { CustomerTooltip } from './CustomerTooltip';

type CustomerPreviewProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerPreview({ item, onSelect, compact }: CustomerPreviewProps) {
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-preview">
      <CustomerNoteItem item={item} />
      <CustomerAmountCell value={item.id} />
      <CustomerTooltip label="Customer tooltip" />
      <Button variant="secondary">Duplicate</Button>
      <UserAvatar title="User avatar" />
      <ImportWizard title="Import wizard" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
