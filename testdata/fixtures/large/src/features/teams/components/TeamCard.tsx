import { ColumnPicker } from '../../../shared/components/ColumnPicker';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Team } from '../types';
import { TeamDateCell } from './cells/TeamDateCell';
import { TeamSkeletonRow } from './TeamSkeletonRow';

type TeamCardProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamCard({ item, onSelect, compact }: TeamCardProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="team-card">
      <TeamDateCell value={item.id} />
      <TeamSkeletonRow label="Team skeleton row" />
      <Button size="small">Delete</Button>
      <Spinner size="small" />
      <ColumnPicker title="Column picker" />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
