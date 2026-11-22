import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IntegrationExportDialog } from '../dialogs/IntegrationExportDialog';
import { IntegrationAttachmentItem } from './IntegrationAttachmentItem';

type IntegrationPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function IntegrationPriorityIcon({ label, size }: IntegrationPriorityIconProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="integration-priority-icon">
      <IntegrationAttachmentItem />
      {open && <IntegrationExportDialog onClose={handleClose} />}
      <Button variant="secondary">Export</Button>
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
}
