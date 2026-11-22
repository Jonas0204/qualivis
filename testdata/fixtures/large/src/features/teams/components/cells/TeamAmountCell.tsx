import { Card } from '../../../../ui/Card/Card';
import { TeamLink } from '../TeamLink';

type TeamAmountCellProps = {
  value: string;
};

export function TeamAmountCell({ value }: TeamAmountCellProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="team-amount-cell">
      <TeamLink label="Team link" />
      <Card />
    </span>
  );
}
