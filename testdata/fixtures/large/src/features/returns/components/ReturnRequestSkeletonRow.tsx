import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';

type ReturnRequestSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ReturnRequestSkeletonRow({ label, size }: ReturnRequestSkeletonRowProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="return-request-skeleton-row">
      <Icon />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}
