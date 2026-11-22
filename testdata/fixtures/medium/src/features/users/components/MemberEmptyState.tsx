import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { MemberDateCell } from './cells/MemberDateCell';
import { MemberPriorityIcon } from './MemberPriorityIcon';

type MemberTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

function MemberTooltip({ label, size }: MemberTooltipProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="member-tooltip">
      <Button size="small">Details</Button>
    </span>
  );
}

type MemberEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberEmptyState({ label, size }: MemberEmptyStateProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="member-empty-state">
      <MemberTooltip label="Member tooltip" />
      <MemberDateCell value="–" />
      <MemberPriorityIcon label="Member priority icon" />
      <Heading variant="secondary">Assign</Heading>
      <Badge variant="secondary">Send</Badge>
      {renderCount(3)}
    </span>
  );
}
