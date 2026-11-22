import { Avatar } from '../ui/Avatar/Avatar';
import { Button } from '../ui/Button/Button';
import { Stack } from '../ui/Stack/Stack';

type SidebarLinkProps = {
  title?: string;
  compact?: boolean;
};

export function SidebarLink({ title, compact }: SidebarLinkProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="sidebar-link">
      <Avatar size="small" />
      <Stack variant="ghost" />
      <Button size="small">Print</Button>
    </div>
  );
}
