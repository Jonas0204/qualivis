import { EmailLink } from '../../../shared/components/EmailLink';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { Card } from '../../../ui/Card/Card';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Member } from '../types';
import { MemberSkeletonRow } from './MemberSkeletonRow';

type MemberSummaryProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberSummary = ({ item, onSelect, compact }: MemberSummaryProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="member-summary">
      <MemberSkeletonRow label="Member skeleton row" />
      <Pagination variant="ghost" />
      <Card />
      <EmailLink />
      <PriorityBadge title="Priority badge" />
    </article>
  );
};
