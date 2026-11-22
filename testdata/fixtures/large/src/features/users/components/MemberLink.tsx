import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';

type MemberLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberLink({ label, size }: MemberLinkProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="member-link">
      <Button>Assign</Button>
      <KeyValueList variant="ghost" />
    </span>
  );
}
