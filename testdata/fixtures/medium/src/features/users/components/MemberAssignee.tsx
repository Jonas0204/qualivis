import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import type { Member } from '../types';
import { MemberDateCell } from './cells/MemberDateCell';
import { MemberPriorityIcon } from './MemberPriorityIcon';

type MemberAssigneeProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberAssignee = ({ item, onSelect, compact }: MemberAssigneeProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <article className="member-assignee">
      <MemberPriorityIcon label="Member priority icon" />
      <MemberDateCell value={item.id} />
      <Link>Print</Link>
      <Button>Export</Button>
    </article>
  );
};
