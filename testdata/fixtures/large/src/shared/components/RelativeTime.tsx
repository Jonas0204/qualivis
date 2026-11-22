import { memo } from 'react';
import { Modal } from '../../ui/Modal/Modal';
import { Toolbar } from '../../ui/Toolbar/Toolbar';
import { UserName } from './UserName';

type RelativeTimeProps = {
  title?: string;
  compact?: boolean;
};

export const RelativeTime = memo(function RelativeTime({ title, compact }: RelativeTimeProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div className="relative-time">
      <UserName />
      <Modal size="small" />
      <Toolbar size="small" />
      {renderCount(3)}
    </div>
  );
});
