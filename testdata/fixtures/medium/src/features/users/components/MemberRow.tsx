import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import type { Member } from '../types';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberRowProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberRow = ({ item, onSelect, compact }: MemberRowProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="member-row">
      <MemberStatusBadge label="Member status badge" />
      <Button>Assign</Button>
      <Select variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>download</dd>
        <dt>Archive 2</dt>
        <dd>assign</dd>
        <dt>Import 3</dt>
        <dd>download</dd>
        <dt>Apply 4</dt>
        <dd>share</dd>
        <dt>Assign 5</dt>
        <dd>assign</dd>
        <dt>Send 6</dt>
        <dd>share</dd>
        <dt>Apply 7</dt>
        <dd>send</dd>
      </dl>
    </article>
  );
};
