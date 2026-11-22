import { type ChangeEvent, type FormEvent, memo, useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Customer } from '../types';
import { CustomerActionsMenu } from './CustomerActionsMenu';

type CustomerCommentItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const CustomerCommentItem = memo(function CustomerCommentItem({ item, onSelect, compact }: CustomerCommentItemProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="customer-comment-item">
      <CustomerActionsMenu />
      <TableCell size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
});
