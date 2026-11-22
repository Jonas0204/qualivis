import { useState } from 'react';
import { ExportButton } from '../../../shared/components/ExportButton';
import { InfiniteList } from '../../../shared/components/InfiniteList';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Text } from '../../../ui/Text/Text';
import type { Member } from '../types';
import { MemberSkeletonRow } from './MemberSkeletonRow';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberNotesProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberNotes({ items, onSelect, loading }: MemberNotesProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-notes">
      <MemberStatusBadge label="Member status badge" />
      <MemberSkeletonRow label="Member skeleton row" />
      <Text>Share</Text>
      <Spinner variant="ghost" />
      <ExportButton />
      <InfiniteList items={items} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </section>
  );
}
