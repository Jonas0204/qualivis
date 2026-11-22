import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Heading } from '../../../ui/Heading/Heading';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { Text } from '../../../ui/Text/Text';
import { TeamCard } from '../../teams/components/TeamCard';
import type { Role } from '../types';
import { RoleActionsMenu } from './RoleActionsMenu';
import { RolePriorityIcon } from './RolePriorityIcon';

type RolePreviewProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RolePreview = ({ item, onSelect, compact }: RolePreviewProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <article className="role-preview">
      <RoleActionsMenu />
      <RolePriorityIcon label="Role priority icon" />
      <Text>Duplicate</Text>
      <Tabs variant="ghost" />
      <Heading variant="secondary">Save</Heading>
      <UserAvatar title="User avatar" />
      <TeamCard item={item} />
    </article>
  );
};
