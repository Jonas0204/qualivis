import { useState } from 'react';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Select } from '../../../ui/Select/Select';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Subscription } from '../types';

type SubscriptionNoteItemProps = {
  item: Subscription;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function SubscriptionNoteItem({ item, onSelect, compact }: SubscriptionNoteItemProps) {
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  if (!item) {
    return null;
  }

  return (
    <article className="subscription-note-item">
      <Select size="small" />
      <TextInput size="small" />
      <HelpTooltip />
      <UserAvatar />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>delete</dd>
        <dt>Apply 2</dt>
        <dd>filter</dd>
        <dt>Details 3</dt>
        <dd>send</dd>
        <dt>Filter 4</dt>
        <dd>archive</dd>
        <dt>Delete 5</dt>
        <dd>send</dd>
        <dt>Print 6</dt>
        <dd>cancel</dd>
        <dt>Assign 7</dt>
        <dd>archive</dd>
        <dt>Duplicate 8</dt>
        <dd>import</dd>
      </dl>
    </article>
  );
}
