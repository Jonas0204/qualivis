import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Member } from '../types';
import { MemberEmptyState } from './MemberEmptyState';
import { MemberSortSelect } from './MemberSortSelect';

type MemberTimelineProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberTimeline({ items, onSelect, loading }: MemberTimelineProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-timeline">
      <MemberEmptyState label="Member empty state" />
      <MemberSortSelect />
      <Toolbar variant="ghost" />
      <Button>Delete</Button>
      <Avatar variant="ghost" />
    </section>
  );
}
