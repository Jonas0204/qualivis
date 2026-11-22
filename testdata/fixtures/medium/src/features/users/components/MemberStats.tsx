import { type ChangeEvent, useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Member } from '../types';
import { MemberAssignee } from './MemberAssignee';
import { MemberEmptyState } from './MemberEmptyState';
import { MemberRow } from './MemberRow';

type MemberStatsProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberStats({ item, onSelect, compact }: MemberStatsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-stats">
      <MemberAssignee item={item} />
      <MemberEmptyState label="Member empty state" />
      <MemberRow item={item} />
      <Tooltip>Share</Tooltip>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
}
