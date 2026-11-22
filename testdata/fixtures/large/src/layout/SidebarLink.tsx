import { useState } from 'react';
import { Avatar } from '../ui/Avatar/Avatar';
import { Button } from '../ui/Button/Button';
import { Stack } from '../ui/Stack/Stack';

type SidebarLinkProps = {
  title?: string;
  compact?: boolean;
};

export function SidebarLink({ title, compact }: SidebarLinkProps) {
  const [attempts, setAttempts] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="sidebar-link">
      <Avatar size="small" />
      <Stack />
      <Button>Approve</Button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
