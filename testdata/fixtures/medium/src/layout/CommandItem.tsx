import { Tabs } from '../ui/Tabs/Tabs';

type CommandItemProps = {
  title?: string;
  compact?: boolean;
};

export function CommandItem({ title, compact }: CommandItemProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="command-item">
      <Tabs size="small" />
    </div>
  );
}
