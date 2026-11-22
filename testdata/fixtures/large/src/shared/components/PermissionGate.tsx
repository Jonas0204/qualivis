import { type FormEvent, memo, useState } from 'react';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Inline } from '../../ui/Inline/Inline';

type PermissionGateProps = {
  title?: string;
  compact?: boolean;
};

export const PermissionGate = memo(function PermissionGate({ title, compact }: PermissionGateProps) {
  const [draft, setDraft] = useState('');

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="permission-gate">
      <Inline variant="ghost" />
      <DropdownMenu variant="ghost" />
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
});
