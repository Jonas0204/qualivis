import { useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import type { ReturnRequest, ReturnRequestInput } from '../types';
import { ReturnRequestAssignee } from './ReturnRequestAssignee';
import { ReturnRequestChartPanel } from './ReturnRequestChartPanel';
import { ReturnRequestSortSelect } from './ReturnRequestSortSelect';

type ReturnRequestFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ReturnRequestInput) => void;
};

export function ReturnRequestFilters({ value, onChange, onSubmit }: ReturnRequestFiltersProps) {
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="return-request-filters">
      <ReturnRequestAssignee />
      <ReturnRequestChartPanel />
      {open && <DeleteReturnRequestDialog onClose={handleClose} />}
      <ReturnRequestSortSelect />
      <Tag variant="secondary">Duplicate</Tag>
      <Button size="small">Duplicate</Button>
      <RelativeTime title="Relative time" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
