import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Member } from '../types';
import { MemberHistoryItem } from './MemberHistoryItem';
import { MemberNoteItem } from './MemberNoteItem';

type MemberHistoryProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MemberHistory = ({ items, onSelect, loading }: MemberHistoryProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="member-history">
      {items.map(item => (
        <MemberHistoryItem key={item.id} item={item} />
      ))}
      <MemberNoteItem item={items[0]} />
      <Tabs variant="ghost" />
      <Icon variant="ghost" />
      <Inline variant="ghost" />
    </section>
  );
};
