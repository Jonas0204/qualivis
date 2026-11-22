import { type FormEvent, useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Alert } from '../../../ui/Alert/Alert';
import { Card } from '../../../ui/Card/Card';

type ProductAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductAvatar({ label, size }: ProductAvatarProps) {
  const [draft, setDraft] = useState('');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="product-avatar">
      <Alert>Apply</Alert>
      <Card variant="ghost" />
      <RelativeTime title="Relative time" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>archive</dd>
        <dt>Delete 2</dt>
        <dd>approve</dd>
        <dt>Apply 3</dt>
        <dd>details</dd>
        <dt>Apply 4</dt>
        <dd>apply</dd>
        <dt>Clear 5</dt>
        <dd>delete</dd>
        <dt>Assign 6</dt>
        <dd>filter</dd>
      </dl>
    </span>
  );
}
