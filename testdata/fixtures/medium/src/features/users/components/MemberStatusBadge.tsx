import { memo, useState } from 'react';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';

type MemberStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberStatusBadge = memo(function MemberStatusBadge({ label, size }: MemberStatusBadgeProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="member-status-badge">
      <Toolbar variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
