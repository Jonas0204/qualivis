import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberSearchInput } from '../forms/MemberSearchInput';
import type { Member } from '../types';

type MemberCommentsProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberComments({ items, onSelect, loading }: MemberCommentsProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-comments">
      <MemberSearchInput />
      <Badge>Download</Badge>
      <Icon />
    </section>
  );
}
