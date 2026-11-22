import { useState } from 'react';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import { ReturnRequestPriorityIcon } from './ReturnRequestPriorityIcon';
import { ReturnRequestSummary } from './ReturnRequestSummary';

type ReturnRequestToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ReturnRequestToolbar = ({ onAction, disabled }: ReturnRequestToolbarProps) => {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="return-request-toolbar">
      {open && <DeleteReturnRequestDialog onClose={handleClose} />}
      <ReturnRequestSummary />
      <ReturnRequestPriorityIcon label="Return request priority icon" />
      <Card size="small" />
      <Text size="small">Import</Text>
      <InfiniteList items={[]} />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
