import { type FormEvent, memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Link } from '../Link/Link';

type LabelProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Label = memo(function Label({ children, variant, size }: LabelProps) {
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="label">
      <Link>Save</Link>
      <Box variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      {children}
    </div>
  );
});
