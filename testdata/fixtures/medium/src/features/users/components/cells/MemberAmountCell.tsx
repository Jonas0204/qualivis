import { type FormEvent, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';

type MemberAmountCellProps = {
  value: string;
};

export function MemberAmountCell({ value }: MemberAmountCellProps) {
  const [draft, setDraft] = useState('');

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="member-amount-cell">
      <Button size="small">Edit</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </span>
  );
}
