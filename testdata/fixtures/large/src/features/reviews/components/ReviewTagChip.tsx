import { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';

type ReviewTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ReviewTagChip({ label, size }: ReviewTagChipProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="review-tag-chip">
      <Inline size="small" />
    </span>
  );
}
