import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { Icon } from '../../../../ui/Icon/Icon';

type CategoryDateCellProps = {
  value: string;
};

export const CategoryDateCell = ({ value }: CategoryDateCellProps) => {
  const [draft, setDraft] = useState('');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="category-date-cell">
      <Icon />
      <Button>Duplicate</Button>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
};
