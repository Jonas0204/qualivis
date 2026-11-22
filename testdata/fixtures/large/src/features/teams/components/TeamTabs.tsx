import { useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Stack } from '../../../ui/Stack/Stack';
import { TeamCard } from './TeamCard';
import { TeamCommentItem } from './TeamCommentItem';
import { TeamComments } from './TeamComments';
import { TeamSummary } from './TeamSummary';

type TeamTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TeamTabs = ({ onAction, disabled }: TeamTabsProps) => {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div role="toolbar" className="team-tabs">
      <TeamCard />
      <TeamComments items={[]} />
      <TeamSummary />
      <TeamCommentItem />
      <Skeleton size="small" />
      <Stack size="small" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>download</dd>
        <dt>Import 2</dt>
        <dd>cancel</dd>
        <dt>Approve 3</dt>
        <dd>share</dd>
        <dt>Import 4</dt>
        <dd>details</dd>
        <dt>Save 5</dt>
        <dd>filter</dd>
        <dt>Download 6</dt>
        <dd>export</dd>
        <dt>Import 7</dt>
        <dd>send</dd>
      </dl>
    </div>
  );
};
