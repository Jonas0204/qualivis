import { useEffect, useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { MemberNoteItem } from './MemberNoteItem';

type MemberPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberPriorityIcon({ label, size }: MemberPriorityIconProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="member-priority-icon">
      <MemberNoteItem />
      <Checkbox size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}
