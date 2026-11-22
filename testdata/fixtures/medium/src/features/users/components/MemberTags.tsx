import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Member } from '../types';
import { MemberAttachmentItem } from './MemberAttachmentItem';

type MemberTagsProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberTags({ items, onSelect, loading }: MemberTagsProps) {
  const [page, setPage] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-tags">
      {items.map(item => (
        <MemberAttachmentItem key={item.id} item={item} />
      ))}
      <Card />
      {renderEmpty()}
    </section>
  );
}
