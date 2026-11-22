import { useState } from 'react';
import { Menu } from '../../../ui/Menu/Menu';
import { Tag } from '../../../ui/Tag/Tag';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';
import { TeamComments } from './TeamComments';
import { TeamPreview } from './TeamPreview';
import { TeamRow } from './TeamRow';

type TeamSidebarProps = {
  item: Team;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const TeamSidebar = ({ item, onSelect, compact }: TeamSidebarProps) => {
  const [expanded, setExpanded] = useState(false);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="team-sidebar">
      <TeamPreview item={item} />
      <TeamComments items={[item]} />
      <TeamRow item={item} />
      <TeamAmountCell value={item.id} />
      <Menu />
      <Tag size="small">Share</Tag>
    </article>
  );
};
