import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import type { Team } from '../types';
import { TeamActionsMenu } from './TeamActionsMenu';
import { TeamSkeletonRow } from './TeamSkeletonRow';
import { TeamTagChip } from './TeamTagChip';

type TeamRowProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamRow({ item, onSelect, compact }: TeamRowProps) {
  const [open, setOpen] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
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

  if (!item) {
    return null;
  }

  return (
    <article className="team-row">
      <TeamSkeletonRow label="Team skeleton row" />
      <TeamActionsMenu />
      <TeamTagChip label="Team tag chip" />
      <Switch />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
