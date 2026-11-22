import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Inline } from '../../../ui/Inline/Inline';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Member, MemberInput } from '../types';

type MemberSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export function MemberSortSelect({ value, onChange, onSubmit }: MemberSortSelectProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="member-sort-select">
      <Inline />
      <TableRow />
      <TagList items={[]} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </form>
  );
}
