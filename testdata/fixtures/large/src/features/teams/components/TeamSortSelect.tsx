import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import type { Team, TeamInput } from '../types';
import { TeamPriorityIcon } from './TeamPriorityIcon';

type TeamSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TeamInput) => void;
};

export function TeamSortSelect({ value, onChange, onSubmit }: TeamSortSelectProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleCollapseAll = () => {
    setExpanded(false);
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

  return (
    <form className="team-sort-select">
      <TeamPriorityIcon label="Team priority icon" />
      <Avatar />
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>share</dd>
        <dt>Share 2</dt>
        <dd>clear</dd>
        <dt>Print 3</dt>
        <dd>reject</dd>
        <dt>Assign 4</dt>
        <dd>archive</dd>
        <dt>Refresh 5</dt>
        <dd>details</dd>
      </dl>
    </form>
  );
}
