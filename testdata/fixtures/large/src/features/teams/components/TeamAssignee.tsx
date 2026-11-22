import { type ChangeEvent, useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import type { Team } from '../types';
import { TeamSkeletonRow } from './TeamSkeletonRow';
import { TeamStatusBadge } from './TeamStatusBadge';

type TeamAssigneeProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamAssignee({ item, onSelect, compact }: TeamAssigneeProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <article className="team-assignee">
      <TeamSkeletonRow label="Team skeleton row" />
      <TeamStatusBadge label="Team status badge" />
      <FormField variant="ghost" />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
}
