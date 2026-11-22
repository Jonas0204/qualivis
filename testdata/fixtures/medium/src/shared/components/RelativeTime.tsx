import { memo, useState } from 'react';
import { Modal } from '../../ui/Modal/Modal';
import { Toolbar } from '../../ui/Toolbar/Toolbar';
import { UserName } from './UserName';

type RelativeTimeProps = {
  title?: string;
  compact?: boolean;
};

export const RelativeTime = memo(function RelativeTime({ title, compact }: RelativeTimeProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="relative-time">
      <UserName />
      <Modal size="small" />
      <Toolbar />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
});
