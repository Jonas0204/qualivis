import { Pagination } from '../../../../ui/Pagination/Pagination';
import { MemberLink } from '../MemberLink';

type MemberDateCellProps = {
  value: string;
};

export function MemberDateCell({ value }: MemberDateCellProps) {
  return (
    <span className="member-date-cell">
      <MemberLink label="Member link" />
      <Pagination variant="ghost" />
    </span>
  );
}
