import { type ChangeEvent, useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { MemberDateCell } from '../components/cells/MemberDateCell';
import { MemberColumnToggle } from '../components/MemberColumnToggle';
import type { Member } from '../types';

type ArchiveMemberDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveMemberDialog({ item, onClose, onConfirm }: ArchiveMemberDialogProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-member-dialog">
      <MemberColumnToggle />
      <MemberDateCell value={item.id} />
      <DatePicker size="small" />
      <MoneyAmount />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>refresh</dd>
        <dt>Reject 2</dt>
        <dd>details</dd>
        <dt>Save 3</dt>
        <dd>share</dd>
        <dt>Duplicate 4</dt>
        <dd>assign</dd>
        <dt>Reject 5</dt>
        <dd>send</dd>
        <dt>Archive 6</dt>
        <dd>details</dd>
        <dt>Import 7</dt>
        <dd>share</dd>
        <dt>Filter 8</dt>
        <dd>edit</dd>
        <dt>Cancel 9</dt>
        <dd>edit</dd>
        <dt>Download 10</dt>
        <dd>duplicate</dd>
        <dt>Import 11</dt>
        <dd>import</dd>
        <dt>Details 12</dt>
        <dd>save</dd>
        <dt>Approve 13</dt>
        <dd>cancel</dd>
        <dt>Archive 14</dt>
        <dd>assign</dd>
        <dt>Apply 15</dt>
        <dd>print</dd>
        <dt>Edit 16</dt>
        <dd>details</dd>
        <dt>Archive 17</dt>
        <dd>print</dd>
        <dt>Edit 18</dt>
        <dd>clear</dd>
        <dt>Edit 19</dt>
        <dd>download</dd>
        <dt>Filter 20</dt>
        <dd>apply</dd>
        <dt>Archive 21</dt>
        <dd>refresh</dd>
        <dt>Reject 22</dt>
        <dd>details</dd>
        <dt>Download 23</dt>
        <dd>duplicate</dd>
        <dt>Export 24</dt>
        <dd>apply</dd>
        <dt>Archive 25</dt>
        <dd>refresh</dd>
        <dt>Save 26</dt>
        <dd>save</dd>
        <dt>Assign 27</dt>
        <dd>print</dd>
        <dt>Export 28</dt>
        <dd>apply</dd>
      </dl>
    </div>
  );
}
