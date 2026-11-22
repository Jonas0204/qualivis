import { Icon } from '../../../ui/Icon/Icon';
import type { Member } from '../types';
import { MemberRow } from './MemberRow';

type MemberOverviewProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberOverview({ item, onSelect, compact }: MemberOverviewProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="member-overview">
      <MemberRow item={item} />
      <Icon />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
