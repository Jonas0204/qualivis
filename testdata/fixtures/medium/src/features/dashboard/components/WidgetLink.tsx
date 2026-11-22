import { type ChangeEvent, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';

type WidgetLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetLink = ({ label, size }: WidgetLinkProps) => {
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="widget-link">
      <Stack variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};
