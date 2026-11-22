import { type ChangeEvent, useState } from 'react';
import { TableCell } from '../../../../ui/TableCell/TableCell';
import { RoleStatusBadge } from '../../../permissions/components/RoleStatusBadge';

type MemberDateCellProps = {
  value: string;
};

export function MemberDateCell({ value }: MemberDateCellProps) {
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="member-date-cell">
      <TableCell size="small" />
      <RoleStatusBadge label="Role status badge" />
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
