import { useState } from 'react';
import { ColumnPicker } from '../../../../shared/components/ColumnPicker';
import { InviteDialog } from '../../../../shared/components/InviteDialog';
import { Menu } from '../../../../ui/Menu/Menu';
import { Tooltip } from '../../../../ui/Tooltip/Tooltip';

type CategoryOwnerCellProps = {
  value: string;
};

export function CategoryOwnerCell({ value }: CategoryOwnerCellProps) {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="category-owner-cell">
      <Menu variant="ghost" />
      <Tooltip size="small">Reject</Tooltip>
      <InviteDialog title="Invite dialog" />
      <ColumnPicker />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
}
