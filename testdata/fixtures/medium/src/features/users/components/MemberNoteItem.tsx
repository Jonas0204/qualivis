import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberSearchInput } from '../forms/MemberSearchInput';
import type { Member } from '../types';
import { MemberStats } from './MemberStats';

type MemberNoteItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberNoteItem = ({ item, onSelect, compact }: MemberNoteItemProps) => {
  const [open, setOpen] = useState(false);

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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-note-item">
      <MemberSearchInput />
      <MemberStats item={item} />
      <Icon />
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>reject</dd>
        <dt>Refresh 2</dt>
        <dd>filter</dd>
        <dt>Refresh 3</dt>
        <dd>approve</dd>
        <dt>Save 4</dt>
        <dd>assign</dd>
        <dt>Send 5</dt>
        <dd>delete</dd>
        <dt>Print 6</dt>
        <dd>duplicate</dd>
      </dl>
    </article>
  );
};
