import { type FormEvent, useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Stack } from '../../../ui/Stack/Stack';
import { ArchiveMemberDialog } from '../dialogs/ArchiveMemberDialog';
import type { Member } from '../types';
import { MemberAttachments } from './MemberAttachments';
import { MemberEmptyState } from './MemberEmptyState';
import { MemberNotes } from './MemberNotes';
import { MemberTagChip } from './MemberTagChip';

type MemberOverviewProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberOverview({ item, onSelect, compact }: MemberOverviewProps) {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="member-overview">
      <MemberNotes items={[item]} />
      {open && <ArchiveMemberDialog item={item} onClose={handleClose} />}
      <MemberEmptyState label="Member empty state" />
      <MemberAttachments items={[item]} />
      <MemberTagChip label="Member tag chip" />
      <EmptyState variant="ghost" />
      <Stack size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
