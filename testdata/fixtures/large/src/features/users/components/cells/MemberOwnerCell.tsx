import { Badge } from '../../../../ui/Badge/Badge';
import { MemberTooltip } from '../MemberTooltip';

type MemberOwnerCellProps = {
  value: string;
};

export function MemberOwnerCell({ value }: MemberOwnerCellProps) {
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="member-owner-cell">
      <MemberTooltip label="Member tooltip" />
      <Badge variant="secondary">Refresh</Badge>
    </span>
  );
}
