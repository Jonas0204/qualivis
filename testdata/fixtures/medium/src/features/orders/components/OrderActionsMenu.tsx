import { type FormEvent, useState } from 'react';
import { Tabs } from '../../../ui/Tabs/Tabs';

type OrderActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderActionsMenu({ onAction, disabled }: OrderActionsMenuProps) {
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div role="toolbar" className="order-actions-menu">
      <Tabs size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
}
