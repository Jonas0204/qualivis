import { Link } from '../../../ui/Link/Link';
import { Stack } from '../../../ui/Stack/Stack';
import type { Team } from '../types';
import { TeamSkeletonRow } from './TeamSkeletonRow';

type TeamCommentsProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TeamComments = ({ items, onSelect, loading }: TeamCommentsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="team-comments">
      <TeamSkeletonRow label="Team skeleton row" />
      <Stack />
      <Link variant="secondary">Clear</Link>
    </section>
  );
};
