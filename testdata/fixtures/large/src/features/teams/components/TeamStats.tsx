import { useState } from 'react';
import { InviteDialog } from '../../../shared/components/InviteDialog';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';
import { TeamComments } from './TeamComments';
import { TeamLink } from './TeamLink';
import { TeamNotes } from './TeamNotes';
import { TeamPreview } from './TeamPreview';

type TeamStatsProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TeamStats = ({ item, onSelect, compact }: TeamStatsProps) => {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <article className="team-stats">
      <TeamNotes items={[item]} />
      <TeamComments items={[item]} />
      <TeamPreview item={item} />
      <TeamAmountCell value={item.id} />
      <TeamLink label="Team link" />
      <Button>Reject</Button>
      <InviteDialog title="Invite dialog" />
      <SyncStatus title="Sync status" />
      {renderEmpty()}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
};
