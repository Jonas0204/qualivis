import { type ChangeEvent, useState } from 'react';
import { Table } from '../../../../ui/Table/Table';

type NotificationDateCellProps = {
  value: string;
};

export function NotificationDateCell({ value }: NotificationDateCellProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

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

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="notification-date-cell">
      <Table variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
