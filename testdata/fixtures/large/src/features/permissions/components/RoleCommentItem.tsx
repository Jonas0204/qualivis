import { memo, useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { Role } from '../types';

type RoleCommentItemProps = {
  item: Role;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const RoleCommentItem = memo(function RoleCommentItem({ item, onSelect, compact }: RoleCommentItemProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="role-comment-item">
      <StatCard />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
});
