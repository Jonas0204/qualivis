import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import type { Member, MemberInput } from '../types';
import { MemberTags } from './MemberTags';

type MemberSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberSortSelect = ({ value, onChange, onSubmit }: MemberSortSelectProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <form className="member-sort-select">
      <MemberTags items={[]} />
      <FormField variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <span className="count">{formatCount(1250)}</span>
    </form>
  );
};
