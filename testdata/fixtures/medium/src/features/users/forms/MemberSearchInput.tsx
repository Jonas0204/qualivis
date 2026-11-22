import { useState } from 'react';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { Button } from '../../../ui/Button/Button';
import type { Member, MemberInput } from '../types';

type MemberSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberSearchInput({ value, onChange, onSubmit }: MemberSearchInputProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="member-search-input">
      <Button size="small">Filter</Button>
      <ErrorBoundaryFallback title="Error boundary fallback" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
