import { type ChangeEvent, type ReactNode, useState } from 'react';

type TableCellProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TableCell = ({ children, variant, size }: TableCellProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div className="table-cell">
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Download 1</dt>
        <dd>export</dd>
        <dt>Apply 2</dt>
        <dd>assign</dd>
        <dt>Apply 3</dt>
        <dd>filter</dd>
        <dt>Refresh 4</dt>
        <dd>refresh</dd>
        <dt>Archive 5</dt>
        <dd>send</dd>
        <dt>Download 6</dt>
        <dd>assign</dd>
        <dt>Save 7</dt>
        <dd>approve</dd>
        <dt>Send 8</dt>
        <dd>share</dd>
      </dl>
      {children}
    </div>
  );
};
