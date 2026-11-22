import { type ChangeEvent, type FormEvent, useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Stack } from '../../../ui/Stack/Stack';

type NotificationColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const NotificationColumnToggle = ({ onAction, disabled }: NotificationColumnToggleProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="notification-column-toggle">
      <Stack variant="ghost" />
      <DatePicker />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input value={draft} onChange={handleDraftChange} />
      {renderCount(3)}
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>reject</dd>
        <dt>Duplicate 2</dt>
        <dd>download</dd>
        <dt>Cancel 3</dt>
        <dd>download</dd>
        <dt>Reject 4</dt>
        <dd>duplicate</dd>
        <dt>Edit 5</dt>
        <dd>assign</dd>
        <dt>Share 6</dt>
        <dd>archive</dd>
      </dl>
    </div>
  );
};
