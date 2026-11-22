import { type ChangeEvent, memo, useState } from 'react';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Inline } from '../../ui/Inline/Inline';

type PermissionGateProps = {
  title?: string;
  compact?: boolean;
};

export const PermissionGate = memo(function PermissionGate({ title, compact }: PermissionGateProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="permission-gate">
      <Inline />
      <DropdownMenu size="small" />
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
});
