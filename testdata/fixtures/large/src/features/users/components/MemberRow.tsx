import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import type { Member } from '../types';
import { MemberAttachmentItem } from './MemberAttachmentItem';
import { MemberNoteItem } from './MemberNoteItem';

type MemberRowProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function MemberRow({ item, onSelect, compact }: MemberRowProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="member-row">
      <MemberAttachmentItem item={item} />
      <MemberNoteItem item={item} />
      <Inline />
      <Button variant="secondary">Download</Button>
    </article>
  );
}
