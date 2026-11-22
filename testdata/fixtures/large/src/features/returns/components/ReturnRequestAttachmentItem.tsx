import { type ChangeEvent, type FormEvent, memo, useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { ReturnRequest } from '../types';

type ReturnRequestAttachmentItemProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestAttachmentItem = memo(function ReturnRequestAttachmentItem({ item, onSelect, compact }: ReturnRequestAttachmentItemProps) {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="return-request-attachment-item">
      <Tooltip variant="secondary">Reject</Tooltip>
      <IconButton />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
});
