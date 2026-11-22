import { type FormEvent, useState } from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { RoleAmountCell } from '../components/cells/RoleAmountCell';
import { RoleDateCell } from '../components/cells/RoleDateCell';
import { RolePriorityIcon } from '../components/RolePriorityIcon';
import type { Role, RoleInput } from '../types';

type RoleGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export const RoleGeneralFields = ({ value, onChange, onSubmit }: RoleGeneralFieldsProps) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <form className="role-general-fields">
      <RolePriorityIcon label="Role priority icon" />
      <RoleDateCell value="–" />
      <RoleAmountCell value="–" />
      <TextInput variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </form>
  );
};
