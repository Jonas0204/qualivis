import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Role } from '../types';
import { RoleColumnToggle } from './RoleColumnToggle';
import { RoleNoteItem } from './RoleNoteItem';
import { RolePriorityIcon } from './RolePriorityIcon';

type RoleSummaryProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function RoleSummary({ item, onSelect, compact }: RoleSummaryProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="role-summary">
      <RoleColumnToggle />
      <RoleNoteItem item={item} />
      <RolePriorityIcon label="Role priority icon" />
      <Badge variant="secondary">Print</Badge>
      <TextInput variant="ghost" />
    </article>
  );
}
