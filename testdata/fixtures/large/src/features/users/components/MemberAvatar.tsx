import { type FormEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { MemberHistoryItem } from './MemberHistoryItem';

type MemberAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberAvatar = ({ label, size }: MemberAvatarProps) => {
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <span className="member-avatar">
      <MemberHistoryItem />
      <Icon size="small" />
      <TableCell variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </span>
  );
};
