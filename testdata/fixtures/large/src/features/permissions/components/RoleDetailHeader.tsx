import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Heading } from '../../../ui/Heading/Heading';
import { Menu } from '../../../ui/Menu/Menu';
import { Stack } from '../../../ui/Stack/Stack';
import { MemberPreview } from '../../users/components/MemberPreview';
import type { Role } from '../types';
import { RoleDateCell } from './cells/RoleDateCell';
import { RoleSummary } from './RoleSummary';

type RoleDetailHeaderProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function RoleDetailHeader({ item, onSelect, compact }: RoleDetailHeaderProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="role-detail-header">
      <RoleSummary item={item} />
      <RoleDateCell value={item.id} />
      <Menu size="small" />
      <Stack variant="ghost" />
      <Heading variant="secondary">Share</Heading>
      <UserAvatar title="User avatar" />
      <MemberPreview item={item} />
    </article>
  );
}
