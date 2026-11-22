import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TeamSearchInput } from '../forms/TeamSearchInput';
import type { Team } from '../types';
import { TeamPreview } from './TeamPreview';

type TeamOverviewProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function TeamOverview({ item, onSelect, compact }: TeamOverviewProps) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="team-overview">
      <TeamPreview item={item} />
      <TeamSearchInput />
      <Button size="small">Delete</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
}
