import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { CategorySkeletonRow } from './CategorySkeletonRow';

type CategoryStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CategoryStatusBadge({ label, size }: CategoryStatusBadgeProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="category-status-badge">
      <CategorySkeletonRow label="Category skeleton row" />
      <Divider variant="ghost" />
      <Button>Details</Button>
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
}
