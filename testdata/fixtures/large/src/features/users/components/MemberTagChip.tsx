import { ActivityItem } from '../../../shared/components/ActivityItem';
import { InviteDialog } from '../../../shared/components/InviteDialog';
import { Button } from '../../../ui/Button/Button';

type MemberTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberTagChip({ label, size }: MemberTagChipProps) {
  return (
    <span className="member-tag-chip">
      <Button variant="secondary">Refresh</Button>
      <InviteDialog title="Invite dialog" />
      <ActivityItem title="Activity item" />
    </span>
  );
}
