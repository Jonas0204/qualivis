import { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Text } from '../../../ui/Text/Text';
import type { Team } from '../types';
import { TeamSidebar } from './TeamSidebar';

type TeamCommentItemProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TeamCommentItem = ({ item, onSelect, compact }: TeamCommentItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="team-comment-item">
      <TeamSidebar item={item} />
      <Text size="small">Details</Text>
      <EmptyState />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderEmpty()}
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>edit</dd>
        <dt>Download 2</dt>
        <dd>apply</dd>
        <dt>Import 3</dt>
        <dd>print</dd>
        <dt>Download 4</dt>
        <dd>duplicate</dd>
        <dt>Edit 5</dt>
        <dd>share</dd>
        <dt>Cancel 6</dt>
        <dd>details</dd>
        <dt>Archive 7</dt>
        <dd>archive</dd>
        <dt>Reject 8</dt>
        <dd>assign</dd>
      </dl>
    </article>
  );
};
