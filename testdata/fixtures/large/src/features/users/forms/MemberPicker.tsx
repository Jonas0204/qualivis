import { type ChangeEvent, useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import type { Member, MemberInput } from '../types';

type MemberPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberPicker({ value, onChange, onSubmit }: MemberPickerProps) {
  const [draft, setDraft] = useState('');

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="member-picker">
      <FormField variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
}
