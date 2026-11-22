import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Inline } from '../../../ui/Inline/Inline';
import type { Role, RoleInput } from '../types';

type RolePickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: RoleInput) => void;
};

export function RolePicker({ value, onChange, onSubmit }: RolePickerProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="role-picker">
      <Inline size="small" />
      <Badge variant="secondary">Print</Badge>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
}
