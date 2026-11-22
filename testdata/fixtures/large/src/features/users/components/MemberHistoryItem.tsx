import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { MemberPicker } from '../forms/MemberPicker';
import type { Member } from '../types';

type MemberHistoryItemProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberHistoryItem = ({ item, onSelect, compact }: MemberHistoryItemProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-history-item">
      <MemberPicker />
      <Card size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
};
