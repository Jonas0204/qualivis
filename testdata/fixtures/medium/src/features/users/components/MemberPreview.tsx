import { type FormEvent, useState } from 'react';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { MemberPicker } from '../forms/MemberPicker';
import type { Member } from '../types';
import { MemberHistoryItem } from './MemberHistoryItem';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberPreviewProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberPreview = ({ item, onSelect, compact }: MemberPreviewProps) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-preview">
      <MemberHistoryItem item={item} />
      <MemberPicker />
      <MemberStatusBadge label="Member status badge" />
      <Text>Apply</Text>
      <Button>Reject</Button>
      <SyncStatus />
      <UserAvatar />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
};
