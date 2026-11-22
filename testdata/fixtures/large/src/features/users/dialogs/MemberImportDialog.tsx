import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { MemberAttachmentItem } from '../components/MemberAttachmentItem';
import type { Member } from '../types';

type MemberImportDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function MemberImportDialog({ item, onClose, onConfirm }: MemberImportDialogProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  return (
    <div role="dialog" className="member-import-dialog">
      <MemberAttachmentItem item={item} />
      <Inline variant="ghost" />
      <Button variant="secondary">Approve</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Import 1</dt>
        <dd>clear</dd>
        <dt>Details 2</dt>
        <dd>reject</dd>
        <dt>Export 3</dt>
        <dd>duplicate</dd>
        <dt>Export 4</dt>
        <dd>save</dd>
      </dl>
    </div>
  );
}
