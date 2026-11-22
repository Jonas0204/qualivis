import { Icon } from '../../../ui/Icon/Icon';
import { MemberPicker } from '../forms/MemberPicker';
import type { Member } from '../types';
import { MemberColumnToggle } from './MemberColumnToggle';
import { MemberNoteItem } from './MemberNoteItem';

type MemberCommentsProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberComments({ items, onSelect, loading }: MemberCommentsProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-comments">
      <MemberPicker />
      <MemberColumnToggle />
      {items.map(item => (
        <MemberNoteItem key={item.id} item={item} />
      ))}
      <Icon size="small" />
      <strong>{formatAmount(129900)}</strong>
      {renderCount(3)}
    </section>
  );
}
