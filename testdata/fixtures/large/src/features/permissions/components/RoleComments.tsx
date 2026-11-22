import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Select } from '../../../ui/Select/Select';
import { TeamLink } from '../../teams/components/TeamLink';
import type { Role } from '../types';
import { RoleIdCell } from './cells/RoleIdCell';

type RoleCommentsProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function RoleComments({ items, onSelect, loading }: RoleCommentsProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="role-comments">
      {items.map(item => (
        <RoleIdCell key={item.id} value={item.id} />
      ))}
      <Select variant="ghost" />
      <UserAvatar />
      <DateLabel />
      <TeamLink label="Team link" />
    </section>
  );
}
