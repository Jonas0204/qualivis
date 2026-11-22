import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Team } from '../types';
import { TeamAmountCell } from './cells/TeamAmountCell';
import { TeamAssignee } from './TeamAssignee';

type TeamTimelineProps = {
  items: Team[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TeamTimeline = ({ items, onSelect, loading }: TeamTimelineProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="team-timeline">
      {items.map(item => (
        <TeamAssignee key={item.id} item={item} />
      ))}
      <TeamAmountCell value="–" />
      <Checkbox variant="ghost" />
      <Button variant="secondary">Print</Button>
      <UserPicker title="User picker" />
      <TagList items={items} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </section>
  );
};
